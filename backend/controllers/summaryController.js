import Case from "../models/Case.js";
import User from "../models/User.js";
import fs from "fs";
import pkg from "pdf-parse";
import mammoth from "mammoth";

const pdf = pkg;

export const generateSummary = async (req, res) => {

  console.log(">>> Pipeline Started for Case:", req.params.caseId);

  try {

    const { caseId } = req.params;

    const [caseData, userData] = await Promise.all([
      Case.findById(caseId).populate("documents"),
      User.findById(req.user.id)
    ]);

    if (!caseData || caseData.user.toString() !== req.user.id) {
      return res.status(404).json({ message: "Case not found or unauthorized" });
    }

    if (!caseData.documents || caseData.documents.length === 0) {
      return res.status(400).json({ message: "No documents uploaded." });
    }

    /* Updated model */
    const selectedModel = "gemini-2.5-flash";

    const apiKey = process.env.GEMINI_API_KEY;

    const GEMINI_URL =
      `https://generativelanguage.googleapis.com/v1/models/${selectedModel}:generateContent?key=${apiKey}`;

    let combinedText =
      `Case Title: ${caseData.title}\nDescription: ${caseData.description}\n\n`;

    for (const doc of caseData.documents) {

      try {

        if (!fs.existsSync(doc.filePath)) {
          console.warn("File missing:", doc.filePath);
          continue;
        }

        const buffer = fs.readFileSync(doc.filePath);

        if (doc.fileName.toLowerCase().endsWith(".pdf")) {

          const data = await pdf(buffer);
          combinedText += `--- ${doc.fileName} ---\n${data.text}\n\n`;

        }
        else if (doc.fileName.toLowerCase().endsWith(".docx")) {

          const data = await mammoth.extractRawText({ path: doc.filePath });
          combinedText += `--- ${doc.fileName} ---\n${data.value}\n\n`;

        }
        else {

          combinedText += `--- ${doc.fileName} ---\n${buffer.toString()}\n\n`;

        }

      } catch (err) {

        console.error("Document read error:", doc.fileName, err.message);

      }

    }

    const limit = 25000;

    const truncatedText =
      combinedText.length > limit
        ? combinedText.substring(0, limit) + "...[TRUNCATED]"
        : combinedText;

    console.log(">>> Extracted text length:", truncatedText.length);

    const systemPrompt =
      "You are a senior legal analyst. Return ONLY valid JSON with keys 'summary' and 'keyPoints'. keyPoints must contain exactly 5 bullet points.";

    const payload = {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${systemPrompt}\n\nAnalyze the following legal material:\n\n${truncatedText}`
            }
          ]
        }
      ]
    };

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Gemini error:", result);
      throw new Error(result.error?.message || "AI analysis failed");
    }

    if (!result.candidates?.[0]?.content?.parts?.[0]?.text) {
      throw new Error("Empty AI response");
    }

    let raw = result.candidates[0].content.parts[0].text;

    raw = raw.replace(/```json/g, "").replace(/```/g, "").trim();

    let aiOutput;

    try {
      aiOutput = JSON.parse(raw);
    } catch {
      throw new Error("AI response parse failed");
    }

    caseData.aiSummary = aiOutput.summary;
    caseData.keyPoints = aiOutput.keyPoints;
    caseData.status = "ready";

    await caseData.save();

    console.log(">>> AI Summary stored");

    res.status(200).json(caseData);

  } catch (error) {

    console.error("!!! PIPELINE ERROR:", error.message);

    res.status(500).json({ message: error.message });

  }

};

export const getSummaryByCase = async (req, res) => {

  try {

    const caseData = await Case.findById(req.params.caseId);

    if (!caseData) {
      return res.status(404).json({ message: "Case not found" });
    }

    if (caseData.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    res.json({
      summary: caseData.aiSummary,
      keyPoints: caseData.keyPoints,
      status: caseData.status
    });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};
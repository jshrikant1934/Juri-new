import Document from "../models/Document.js";
import Case from "../models/Case.js";
import fs from "fs";

export const uploadDocument = async (req, res) => {
  try {
    const { caseId } = req.body;

    const caseData = await Case.findById(caseId);

    if (!caseData) {
      return res.status(404).json({ message: "Case not found" });
    }

    if (caseData.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const newDocument = await Document.create({
      case: caseId,
      fileName: req.file.filename,
      filePath: req.file.path,
      uploadedBy: req.user.id
    });

    await Case.findByIdAndUpdate(caseId, {
      $push: { documents: newDocument._id }
    });

    res.status(201).json(newDocument);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    const { id } = req.params;

    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    // Only the uploader can delete
    if (document.uploadedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Remove the physical file from disk
    if (fs.existsSync(document.filePath)) {
      fs.unlinkSync(document.filePath);
    }

    // Remove reference from the Case
    await Case.findByIdAndUpdate(document.case, {
      $pull: { documents: document._id }
    });

    // Delete the Document record
    await document.deleteOne();

    res.status(200).json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
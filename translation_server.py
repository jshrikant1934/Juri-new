from fastapi import FastAPI
from pydantic import BaseModel
from transformers import AutoModelForSeq2SeqLM, NllbTokenizer
from fastapi.middleware.cors import CORSMiddleware
import torch
import os
import time

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Correct model (quantized and CPU friendly)
MODEL_DIR = AutoModelForSeq2SeqLM.from_pretrained("Rewatiramans/nllb-200-distilled-600M-4bit")

# CPU optimizations
torch.backends.mkldnn.enabled = True
torch.set_float32_matmul_precision("high")

NUM_THREADS = os.cpu_count() or 4
torch.set_num_threads(NUM_THREADS)
torch.set_num_interop_threads(NUM_THREADS)

print("CPU threads:", NUM_THREADS)

# Load tokenizer
tokenizer = NllbTokenizer.from_pretrained(MODEL_DIR)

# Load model
model = AutoModelForSeq2SeqLM.from_pretrained(
    MODEL_DIR,
    low_cpu_mem_usage=True
)

device = torch.device("cpu")
print("Translation model running on:", device)

model.to(device)
model.eval()


class TranslationRequest(BaseModel):
    texts: list[str]
    source_lang: str = "eng_Latn"
    target_lang: str = "mar_Deva"


def translate_batch(texts, src_lang, tgt_lang):

    cleaned = [(t or "")[:800] for t in texts]

    tokenizer.src_lang = src_lang

    inputs = tokenizer(
        cleaned,
        return_tensors="pt",
        padding=True,
        truncation=True,
        max_length=256
    )

    tgt_token_id = tokenizer.convert_tokens_to_ids(tgt_lang)

    start = time.time()

    with torch.inference_mode():
        output = model.generate(
            **inputs,
            forced_bos_token_id=tgt_token_id,
            max_new_tokens=60,
            num_beams=1,
            do_sample=False,
            use_cache=True
        )

    translations = tokenizer.batch_decode(
        output,
        skip_special_tokens=True
    )

    print("Translation time:", round(time.time() - start, 2), "seconds")

    return translations


@app.post("/translate")
def translate_text(req: TranslationRequest):

    translations = translate_batch(
        req.texts,
        req.source_lang,
        req.target_lang
    )

    return {
        "translations": translations
    }
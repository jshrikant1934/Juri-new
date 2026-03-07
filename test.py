from transformers import AutoModelForSeq2SeqLM, NllbTokenizer
import torch

MODEL_DIR = "Rewatiramans/nllb-200-distilled-600M-4bit"

tokenizer = NllbTokenizer.from_pretrained(
    MODEL_DIR,
    src_lang="mar_Deva"
)

model = AutoModelForSeq2SeqLM.from_pretrained(
    MODEL_DIR,
    device_map="auto",
    low_cpu_mem_usage=True
)

model.eval()

def translate(text, target_lang):
    tokenizer.src_lang = "mar_Deva"

    inputs = tokenizer(text, return_tensors="pt").to(model.device)

    tgt_token_id = tokenizer.convert_tokens_to_ids(target_lang)

    with torch.no_grad():
        output = model.generate(
            **inputs,
            forced_bos_token_id=tgt_token_id,
            max_length=192
        )

    return tokenizer.decode(output[0], skip_special_tokens=True)


tests = [
    "माझं नाव shrikant आहे",
    "मला तंत्रज्ञान आणि व्यवसायात रस आहे",
    "हा प्रकल्प मराठी ते इंग्रजी भाषांतरासाठी आहे"
]

for t in tests:
    print("MR:", t)
    print("EN:", translate(t, "eng_Latn"))
    print("-" * 50)


# model downloading code here for future reference

# from transformers import AutoModelForSeq2SeqLM, BitsAndBytesConfig, NllbTokenizer
# import torch

# MODEL_NAME = "facebook/nllb-200-distilled-600M"
# SAVE_DIR = "Rewatiramans/nllb-200-distilled-600M-4bit"

# bnb_config = BitsAndBytesConfig(
#     load_in_4bit=True,
#     bnb_4bit_use_double_quant=True,
#     bnb_4bit_quant_type="nf4",
#     bnb_4bit_compute_dtype=torch.float16
# )

# tokenizer = NllbTokenizer.from_pretrained(
#     MODEL_NAME,
#     src_lang="eng_Latn"
# )

# model = AutoModelForSeq2SeqLM.from_pretrained(
#     MODEL_NAME,
#     quantization_config=bnb_config,
#     device_map="auto"
# )

# tokenizer.save_pretrained(SAVE_DIR)
# model.save_pretrained(SAVE_DIR)

# print("DONE")
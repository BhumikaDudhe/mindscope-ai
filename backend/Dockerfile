FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy app code
COPY . .

# HuggingFace Spaces uses port 7860
EXPOSE 7860

# Pre-download models at build time (optional but recommended)
RUN python -c "
from transformers import pipeline
pipeline('text-classification', model='distilbert/distilbert-base-uncased-finetuned-sst-2-english')
pipeline('text-classification', model='j-hartmann/emotion-english-distilroberta-base', top_k=None)
pipeline('zero-shot-classification', model='facebook/bart-large-mnli')
pipeline('text-classification', model='unitary/toxic-bert')
print('Models downloaded!')
"

CMD ["gunicorn", "app:app", "--bind", "0.0.0.0:7860", "--workers", "1", "--timeout", "300"]
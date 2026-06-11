# ============================================================
# utils/analyzer.py
# Wraps all four Hugging Face inference pipelines.
# Models are loaded ONCE at startup and reused.
# ============================================================

from transformers import pipeline
import logging

logger = logging.getLogger(__name__)


class MindScopeAnalyzer:
    """
    Lazy-loads four HuggingFace pipelines:
      1. Sentiment  — distilbert-base-uncased-finetuned-sst-2-english
      2. Emotion    — j-hartmann/emotion-english-distilroberta-base
      3. Zero-Shot  — facebook/bart-large-mnli
      4. Toxicity   — unitary/toxic-bert
    """

    INTENT_LABELS = [
        "academic pressure",
        "relationship issue",
        "mental health support",
        "motivation needed",
        "career stress",
        "loneliness",
    ]

    def __init__(self):
        logger.info("Loading MindScope models — this may take a minute on first run…")
        self._sentiment_pipe = None
        self._emotion_pipe   = None
        self._zero_shot_pipe = None
        self._toxicity_pipe  = None

    # ── Lazy loaders ──────────────────────────────────────
    @property
    def sentiment_pipe(self):
        if self._sentiment_pipe is None:
            logger.info("Loading sentiment model…")
            self._sentiment_pipe = pipeline(
                "text-classification",
                model="distilbert/distilbert-base-uncased-finetuned-sst-2-english",
                truncation=True,
                max_length=512,
            )
        return self._sentiment_pipe

    @property
    def emotion_pipe(self):
        if self._emotion_pipe is None:
            logger.info("Loading emotion model…")
            self._emotion_pipe = pipeline(
                "text-classification",
                model="j-hartmann/emotion-english-distilroberta-base",
                top_k=None,          # return all labels
                truncation=True,
                max_length=512,
            )
        return self._emotion_pipe

    @property
    def zero_shot_pipe(self):
        if self._zero_shot_pipe is None:
            logger.info("Loading zero-shot model…")
            self._zero_shot_pipe = pipeline(
                "zero-shot-classification",
                model="facebook/bart-large-mnli",
            )
        return self._zero_shot_pipe

    @property
    def toxicity_pipe(self):
        if self._toxicity_pipe is None:
            logger.info("Loading toxicity model…")
            self._toxicity_pipe = pipeline(
                "text-classification",
                model="unitary/toxic-bert",
                truncation=True,
                max_length=512,
            )
        return self._toxicity_pipe

    # ── Public API ────────────────────────────────────────
    def get_sentiment(self, text: str) -> dict:
        """
        Returns: { "label": "POSITIVE"|"NEGATIVE", "score": float }
        """
        result = self.sentiment_pipe(text)[0]
        return {
            "label": result["label"],          # "POSITIVE" or "NEGATIVE"
            "score": round(result["score"], 4),
        }

    def get_emotions(self, text: str) -> list[dict]:
        """
        Returns list of all 7 emotion labels sorted by score desc.
        e.g. [{"label": "sadness", "score": 0.72}, ...]
        """
        raw = self.emotion_pipe(text)[0]   # list of {label, score}
        emotions = [
            {"label": r["label"].lower(), "score": round(r["score"], 4)}
            for r in raw
        ]
        # Map Hartmann labels → our labels (they already match mostly)
        label_map = {
            "joy": "joy", "sadness": "sadness", "anger": "anger",
            "fear": "fear", "disgust": "anxiety", "surprise": "anxiety",
            "neutral": "neutral",
        }
        mapped = {}
        for e in emotions:
            key = label_map.get(e["label"], e["label"])
            mapped[key] = round(mapped.get(key, 0) + e["score"], 4)

        # Ensure our 6 target emotions always appear
        targets = ["joy", "sadness", "anger", "fear", "anxiety", "love"]
        result = []
        for t in targets:
            result.append({"label": t, "score": mapped.get(t, 0.0)})

        # Normalize so scores sum to ~1
        total = sum(e["score"] for e in result) or 1
        for e in result:
            e["score"] = round(e["score"] / total, 4)

        return sorted(result, key=lambda x: x["score"], reverse=True)

    def get_intent(self, text: str) -> list[dict]:
        """
        Zero-shot classification against INTENT_LABELS.
        Returns list sorted by score desc.
        """
        result = self.zero_shot_pipe(text, candidate_labels=self.INTENT_LABELS)
        intents = [
            {"label": label, "score": round(score, 4)}
            for label, score in zip(result["labels"], result["scores"])
        ]
        return sorted(intents, key=lambda x: x["score"], reverse=True)

    def get_toxicity(self, text: str) -> dict:
        """
        Returns: { "label": "TOXIC"|"NON-TOXIC", "score": float }
        toxic-bert returns label "toxic" with probability of being toxic.
        """
        result = self.toxicity_pipe(text)[0]
        is_toxic = result["label"].lower() == "toxic"
        score    = round(result["score"], 4)
        return {
            "label": "TOXIC" if is_toxic else "NON-TOXIC",
            "score": score if is_toxic else round(1 - score, 4),
        }

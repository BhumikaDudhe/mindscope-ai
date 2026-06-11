# ============================================================
# utils/store.py
# Simple JSON-file backed analytics store.
# In production, swap this for PostgreSQL / Redis.
# ============================================================

import json
import os
from datetime import datetime
from collections import Counter

STORE_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "analyses.json")


class AnalysisStore:
    def __init__(self):
        os.makedirs(os.path.dirname(STORE_PATH), exist_ok=True)
        if not os.path.exists(STORE_PATH):
            self._write([])

    # ── Persistence helpers ────────────────────────────────
    def _read(self) -> list:
        try:
            with open(STORE_PATH, "r") as f:
                return json.load(f)
        except Exception:
            return []

    def _write(self, data: list):
        with open(STORE_PATH, "w") as f:
            json.dump(data, f, indent=2)

    # ── Public API ─────────────────────────────────────────
    def save(self, analysis: dict):
        """Append a new analysis record (keep last 500)."""
        records = self._read()
        records.append(analysis)
        records = records[-500:]   # rolling window
        self._write(records)

    def get_recent(self, limit: int = 20) -> list:
        records = self._read()
        return records[-limit:][::-1]   # newest first

    def get_stats(self) -> dict:
        records = self._read()
        if not records:
            return {
                "total_analyses": 0,
                "emotion_counts": {},
                "sentiment_counts": {"POSITIVE": 0, "NEGATIVE": 0},
                "risk_counts": {"LOW": 0, "MEDIUM": 0, "HIGH": 0},
                "intent_counts": {},
                "avg_sentiment_score": 0,
            }

        emotion_counts  = Counter(r.get("top_emotion", "unknown") for r in records)
        sentiment_counts = Counter(r["sentiment"]["label"] for r in records)
        risk_counts     = Counter(r["risk"]["level"] for r in records)
        intent_counts   = Counter(r.get("top_intent", "unknown") for r in records)

        avg_sentiment = round(
            sum(r["sentiment"]["score"] for r in records) / len(records), 4
        )

        # Emotion trend: count per emotion across all analyses
        all_emotions = {}
        for r in records:
            for e in r.get("emotions", []):
                key = e["label"]
                all_emotions[key] = round(all_emotions.get(key, 0) + e["score"], 4)

        return {
            "total_analyses": len(records),
            "emotion_counts": dict(emotion_counts.most_common()),
            "emotion_avg_scores": {k: round(v / len(records), 4) for k, v in all_emotions.items()},
            "sentiment_counts": dict(sentiment_counts),
            "risk_counts": dict(risk_counts),
            "intent_counts": dict(intent_counts.most_common()),
            "avg_sentiment_score": avg_sentiment,
            "positive_rate": round(sentiment_counts.get("POSITIVE", 0) / len(records), 4),
            "high_risk_count": risk_counts.get("HIGH", 0),
            "first_analysis": records[0].get("timestamp"),
            "last_analysis": records[-1].get("timestamp"),
        }

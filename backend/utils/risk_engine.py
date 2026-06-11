# ============================================================
# utils/risk_engine.py
# Custom rule-based risk detection engine.
# Combines model outputs + keyword signals.
# ============================================================

import re

# Keywords that signal elevated or critical risk
HIGH_RISK_PHRASES = [
    "kill myself", "end my life", "want to die", "don't want to live",
    "suicide", "suicidal", "no reason to live", "better off dead",
    "hurt myself", "self harm", "cutting myself", "can't go on",
    "goodbye forever", "final note", "last message",
]

MEDIUM_RISK_PHRASES = [
    "nobody cares", "completely alone", "no one understands",
    "hopeless", "worthless", "useless", "hate myself",
    "can't take it", "breaking down", "falling apart",
    "give up", "too much", "can't cope",
]


class RiskEngine:
    """
    Evaluates risk level from model outputs + keyword scan.

    Risk matrix:
    ┌──────────────────────────────────────────────────────┐
    │ HIGH_RISK_PHRASES detected          → HIGH           │
    │ Sadness > 0.5  AND  Loneliness top → MEDIUM-HIGH    │
    │ Fear/Anxiety > 0.6                 → MEDIUM          │
    │ Positive sentiment + Joy top       → LOW             │
    │ Default                            → LOW             │
    └──────────────────────────────────────────────────────┘
    """

    def evaluate(self, sentiment: dict, emotions: list, text: str) -> dict:
        text_lower = text.lower()

        # ── 1. Hard keyword scan (highest priority) ────────
        for phrase in HIGH_RISK_PHRASES:
            if phrase in text_lower:
                return {
                    "level": "HIGH",
                    "score": 0.95,
                    "reason": "Language indicating potential self-harm or crisis detected.",
                    "resources": self._crisis_resources(),
                }

        # ── 2. Build emotion lookup ────────────────────────
        emotion_map = {e["label"]: e["score"] for e in emotions}
        sadness  = emotion_map.get("sadness", 0)
        anxiety  = emotion_map.get("anxiety", 0)
        fear     = emotion_map.get("fear", 0)
        joy      = emotion_map.get("joy", 0)
        anger    = emotion_map.get("anger", 0)

        top_emotion = max(emotions, key=lambda e: e["score"])["label"] if emotions else "neutral"

        # ── 3. Medium-risk keyword boost ──────────────────
        medium_keyword_hit = any(p in text_lower for p in MEDIUM_RISK_PHRASES)

        # ── 4. Rule evaluation ────────────────────────────
        score = 0.0
        reasons = []

        # Sadness + loneliness combo
        if sadness > 0.45 and "lonely" in text_lower or "alone" in text_lower:
            score += 0.35
            reasons.append("sadness with loneliness signals")

        # High anxiety / fear
        if anxiety > 0.55 or fear > 0.55:
            score += 0.25
            reasons.append("elevated anxiety or fear")

        # Negative sentiment amplifier
        if sentiment["label"] == "NEGATIVE" and sentiment["score"] > 0.85:
            score += 0.15
            reasons.append("strongly negative tone")

        # Medium keyword boost
        if medium_keyword_hit:
            score += 0.25
            reasons.append("distressing language patterns")

        # Anger amplifier
        if anger > 0.5:
            score += 0.10
            reasons.append("heightened anger")

        # Positive dampener
        if sentiment["label"] == "POSITIVE" and joy > 0.4:
            score = max(0.0, score - 0.30)

        score = round(min(score, 0.90), 4)

        # ── 5. Map score → level ──────────────────────────
        if score >= 0.55:
            level = "HIGH"
            reason = " & ".join(reasons) if reasons else "Multiple distress signals detected."
        elif score >= 0.25:
            level = "MEDIUM"
            reason = " & ".join(reasons) if reasons else "Some emotional distress indicators present."
        else:
            level = "LOW"
            reason = "Positive or neutral emotional state detected." if not reasons else "Mild concerns, no immediate risk indicators."

        result = {
            "level": level,
            "score": score,
            "reason": reason.capitalize(),
        }
        if level in ("HIGH", "MEDIUM"):
            result["resources"] = self._crisis_resources()

        return result

    @staticmethod
    def _crisis_resources() -> list:
        return [
            {"name": "iCall (India)", "contact": "9152987821"},
            {"name": "Vandrevala Foundation", "contact": "1860-2662-345"},
            {"name": "988 Suicide & Crisis Lifeline (US)", "contact": "988"},
            {"name": "Crisis Text Line (US)", "contact": "Text HOME to 741741"},
        ]

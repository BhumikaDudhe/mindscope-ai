# ============================================================
# MindScope AI — Flask Backend
# app.py  (entry point)
# ============================================================

from flask import Flask, request, jsonify
from flask_cors import CORS
import time
import json
from datetime import datetime

from utils.analyzer import MindScopeAnalyzer
from utils.risk_engine import RiskEngine
from utils.store import AnalysisStore

# ── App setup ──────────────────────────────────────────────
app = Flask(__name__)
CORS(app, origins="*")

analyzer = MindScopeAnalyzer()
risk_engine = RiskEngine()
store = AnalysisStore()

# ── Health check ───────────────────────────────────────────
@app.route("/", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "MindScope AI", "version": "1.0.0"})


# ── POST /analyze ──────────────────────────────────────────
@app.route("/analyze", methods=["POST"])
def analyze():
    """
    Accepts JSON: { "text": "..." }
    Returns full wellness analysis.
    """
    data = request.get_json(silent=True)
    if not data or "text" not in data:
        return jsonify({"error": "Request body must contain a 'text' field."}), 400

    text = data["text"].strip()
    if not text:
        return jsonify({"error": "Text cannot be empty."}), 400
    if len(text) > 2000:
        return jsonify({"error": "Text too long. Max 2000 characters."}), 400

    start = time.time()

    try:
        sentiment   = analyzer.get_sentiment(text)
        emotions    = analyzer.get_emotions(text)
        intent      = analyzer.get_intent(text)
        toxicity    = analyzer.get_toxicity(text)
        risk        = risk_engine.evaluate(sentiment, emotions, text)

        result = {
            "text": text,
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "processing_time_ms": round((time.time() - start) * 1000),
            "sentiment": sentiment,
            "emotions": emotions,
            "top_emotion": max(emotions, key=lambda e: e["score"])["label"],
            "intent": intent,
            "top_intent": max(intent, key=lambda i: i["score"])["label"],
            "toxicity": toxicity,
            "risk": risk,
        }

        store.save(result)
        return jsonify(result), 200

    except Exception as exc:
        app.logger.error(f"Analysis error: {exc}")
        return jsonify({"error": "Analysis failed. Please try again.", "detail": str(exc)}), 500


# ── GET /stats ─────────────────────────────────────────────
@app.route("/stats", methods=["GET"])
def stats():
    """Returns aggregated analytics across all stored analyses."""
    try:
        return jsonify(store.get_stats()), 200
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


# ── GET /history ───────────────────────────────────────────
@app.route("/history", methods=["GET"])
def history():
    """Returns the last N analyses (default 20)."""
    limit = min(int(request.args.get("limit", 20)), 100)
    return jsonify(store.get_recent(limit)), 200


if __name__ == "__main__":
    print("🧠 MindScope AI backend starting…")
    app.run(debug=False, host="0.0.0.0", port=7860)

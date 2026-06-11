# 🧠 MindScope AI

**AI-powered emotional wellness and intent analysis platform for students.**

Analyzes text to detect **sentiment**, **emotions**, **intent**, **toxicity**, and **mental wellness risk** — built for school and college students.

---

## ✨ Features

| Feature | Details |
|---|---|
| Sentiment Analysis | Positive / Negative with confidence score |
| Emotion Detection | Joy, Sadness, Anger, Fear, Anxiety, Love |
| Intent Classification | Academic pressure, Loneliness, Career stress, etc. |
| Toxicity Detection | Safe / Toxic classification |
| Risk Engine | LOW / MEDIUM / HIGH risk with crisis resources |
| Analytics Dashboard | Charts, trends, history |
| Voice Input | Web Speech API (Chrome/Edge) |
| Downloadable Report | TXT wellness summary |
| Mobile Responsive | Works on all screen sizes |

---

## 🏗 Project Structure

```
mindscope-ai/
├── backend/
│   ├── app.py                  ← Flask entry point
│   ├── requirements.txt
│   ├── render.yaml             ← Render deployment config
│   ├── utils/
│   │   ├── analyzer.py         ← HuggingFace pipelines
│   │   ├── risk_engine.py      ← Custom risk logic
│   │   └── store.py            ← JSON analytics store
│   └── data/                   ← Auto-created for JSON storage
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js              ← Root with React Router
│   │   ├── index.js
│   │   ├── index.css           ← Global styles + Tailwind
│   │   ├── hooks/
│   │   │   └── useAnalysis.js  ← Global state (Context API)
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── GlassCard.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── RiskMeter.jsx
│   │   │   └── VoiceInput.jsx
│   │   └── pages/
│   │       ├── LandingPage.jsx
│   │       ├── AnalysisPage.jsx
│   │       ├── ResultsPage.jsx
│   │       └── DashboardPage.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vercel.json             ← Vercel deployment config
│
└── README.md
```

---

## 🚀 Local Setup

### 1. Backend

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
# Server starts at http://localhost:5000
```

> **Note:** HuggingFace models are downloaded automatically on first run (~2–4 GB).
> Use a machine with at least 8 GB RAM. GPU optional but speeds things up.

### 2. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Add your backend URL to environment
echo "REACT_APP_API_URL=http://localhost:5000" > .env

# Start dev server
npm start
# Opens at http://localhost:3000
```

---

## 🌐 Deployment

### Backend → Render

1. Push the `backend/` folder to a GitHub repo.
2. Go to [render.com](https://render.com) → New → Web Service.
3. Connect your repo.
4. Build command: `pip install -r requirements.txt`
5. Start command: `gunicorn app:app --workers 1 --timeout 120`
6. Set environment: `PYTHON_VERSION = 3.11.0`

> First deploy may take 5–10 min (model downloads).

### Frontend → Vercel

1. Push the `frontend/` folder to GitHub.
2. Go to [vercel.com](https://vercel.com) → Import Project.
3. Set `REACT_APP_API_URL` in Environment Variables to your Render backend URL.
4. Deploy — Vercel handles everything else.

---

## 🤖 HuggingFace Models Used

| Task | Model |
|---|---|
| Sentiment | `distilbert/distilbert-base-uncased-finetuned-sst-2-english` |
| Emotions | `j-hartmann/emotion-english-distilroberta-base` |
| Zero-Shot Intent | `facebook/bart-large-mnli` |
| Toxicity | `unitary/toxic-bert` |

---

## 🛡️ API Endpoints

### `POST /analyze`
```json
// Request
{ "text": "I've been feeling really anxious about exams..." }

// Response
{
  "sentiment": { "label": "NEGATIVE", "score": 0.92 },
  "emotions": [
    { "label": "anxiety", "score": 0.68 },
    { "label": "fear", "score": 0.22 }
  ],
  "top_emotion": "anxiety",
  "intent": [
    { "label": "academic pressure", "score": 0.71 }
  ],
  "top_intent": "academic pressure",
  "toxicity": { "label": "NON-TOXIC", "score": 0.97 },
  "risk": { "level": "MEDIUM", "score": 0.4, "reason": "Elevated anxiety detected." }
}
```

### `GET /stats`
Returns aggregated analytics across all stored analyses.

### `GET /history?limit=20`
Returns the N most recent analyses.

---

## ⚠️ Disclaimer

MindScope AI is a self-reflection tool built for educational purposes.
It is **not** a substitute for professional mental health care.

If you or someone you know is in crisis:
- **India:** iCall — 9152987821
- **India:** Vandrevala Foundation — 1860-2662-345
- **US:** 988 Suicide & Crisis Lifeline — call or text **988**
- **US:** Crisis Text Line — text **HOME** to **741741**

---

## 📄 License

MIT — free to use, modify, and deploy.

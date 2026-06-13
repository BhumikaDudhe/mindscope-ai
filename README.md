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

## 🤖 HuggingFace Models Used

| Task | Model |
|---|---|
| Sentiment | `distilbert/distilbert-base-uncased-finetuned-sst-2-english` |
| Emotions | `j-hartmann/emotion-english-distilroberta-base` |
| Zero-Shot Intent | `facebook/bart-large-mnli` |
| Toxicity | `unitary/toxic-bert` |

---

.

<<<<<<< HEAD
# BioEthiShield

This workspace contains a full-stack scaffold for BioEthiShield: a bioethics and biosafety assessment platform.

Structure:
- `package.json` - backend server dependencies and scripts
- `src/` - backend source (Express, MongoDB, models, routes)
- `client/` - frontend (Vite + React + Tailwind)

Quick start (backend):

1. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`. Optionally set `OPENAI_API_KEY` to enable LLM and STT features.
2. Install backend dependencies:

```powershell
cd "c:\Users\KAVYA\Documents\OneDrive\Notes\BioSafety Project_BioEthiShield"
npm install
npm run dev
```

Notes on optional integrations:
- To enable LLM-driven analysis and Whisper STT, set `OPENAI_API_KEY` in `.env`.
- The server attempts to use `pdf-parse` and `mammoth` for parsing PDF and DOCX files. If those packages are not installed, the parser falls back to a stub extraction.
- If you add or remove parsing/STT packages, run `npm install` in the root project folder to sync dependencies.

Quick start (frontend):

```powershell
cd client
npm install
npm run dev
```

Notes:
- Many AI features, file parsers, and speech-to-text integrations are stubbed and need production integrations.
- Use the provided models and routes as starting points.
=======
# BioEthiShield
>>>>>>> 50399a83e869368741b55ff6def4ad1c514d9cdc

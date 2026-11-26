# YTGenAI

A full-stack interview-planning app with a React frontend and an Express backend.

## Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://127.0.0.1:27017/ytgenai`
- A Groq API key for AI generation

## Backend

1. Open a terminal in `Backend`
2. Copy `.env.example` to `.env` and update the values
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the API server:
   ```bash
   npm run dev
   ```

The API listens on `http://localhost:3000` by default.

## Frontend

1. Open a terminal in `Frontend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

The app runs on `http://localhost:5173` by default.

## Notes

- The backend uses MongoDB for auth and report storage.
- The AI features require `GROQ_API_KEY` in the backend environment. The default model is `openai/gpt-oss-20b`; set `GROQ_MODEL` to use another Groq model that supports structured outputs.
- If you do not want to use the cloud API, keep the backend disabled until the environment is configured.

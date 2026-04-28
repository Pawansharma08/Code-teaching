# Live Programming Teacher

1. Prerequisites: Python 3.11+, Node.js 18+
2. Backend setup:
   ```bash
   cd backend
   pip install -r requirements.txt
   cp ../.env.example .env
   uvicorn main:app --reload --port 8000
   ```
3. Frontend setup:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

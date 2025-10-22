# TaskFlow API

## Run locally
1. npm install
2. npm start
3. API base: http://localhost:3000

## Endpoints
- GET /api/tasks
  - Returns JSON array of tasks
- POST /api/tasks
  - Body JSON: { "title": "...", "description": "...", "priority": "low|medium|high|urgent" }
  - Returns created task

## Deployed URL
https://<your-service>.onrender.com

## Notes
- tasks are stored in data/tasks.json
- ensure PORT is provided by host (process.env.PORT)

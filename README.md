# DevOps Hub

One-click deployment of GitHub projects to AWS EC2 with Docker, with a live DevOps monitoring dashboard.

Connect GitHub and AWS, select a repository, and DevOps Hub creates an EC2 server, builds the Docker image, runs the container, and shows deployment status, logs and metrics in one dashboard. Jenkins CI/CD integration is optional.

## Architecture

```
[ Frontend ]  ->  [ Backend ]  ->  [ MongoDB ]
 React/Vite       Node/Express     users, deployments,
 port 5173        port 5000        logs, metrics
                       |
          GitHub - AWS EC2 - Docker - Jenkins (optional)
```

Socket.io streams live deployment logs to the dashboard.

## Quick start (Docker)

```bash
docker compose up --build
```

Then open http://localhost:5000

## Local development

Backend:

```bash
cd backend
cp .env.example .env   # fill in your values
npm install
npm run dev            # http://localhost:5000
```

Frontend (new terminal):

```bash
cd frontend
cp .env.example .env
npm install
npm run dev            # http://localhost:5173
```

MongoDB must be running locally, or set `MONGO_URI` in `backend/.env` to a MongoDB Atlas connection string.

## Features

- Email/password and Google OAuth authentication
- Connect GitHub, list repositories
- One-click deploy to EC2 using Docker, with live logs
- Deployment history, restart and rollback
- Infrastructure metrics, alerts and health checks
- Optional Jenkins pipeline integration
- AI-assisted deployment failure analysis

## Project structure

- `frontend/` - React + Vite + Tailwind dashboard
- `backend/` - Node.js + Express API, Socket.io, AWS/GitHub/Docker services
- `docker-compose.yml` - MongoDB + backend (serves built frontend)
- `docs/archive/` - historical implementation notes

## Security

Never commit real keys or tokens. Keep secrets in `.env` files (gitignored) and rotate any token that has been shared.

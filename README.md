# LearnVerse AI

Learn Smarter. Teach Better.

LearnVerse AI is a microservices-based learning SaaS for live courses, recorded learning, AI study assistance, payments, analytics, certificates, gamification, and coding practice. The platform is owned by DevAnurag9 and is structured for Docker, Kubernetes, CI/CD, and observable production operation.

## Architecture

```text
Clients
  |
API Gateway :8000
  |
  +-- Auth Service
  +-- Users Service
  +-- Courses Service
  +-- Live Class Service
  +-- Video Service
  +-- Payment Service
  +-- Chat Service
  +-- Notification Service
  +-- AI Service
  +-- Recommendation Service
  +-- Analytics Service
  +-- Certificate Service
  +-- Gamification Service
  +-- Coding Playground Service
  |
MongoDB + Redis + RabbitMQ + MinIO + Prometheus + Grafana
```

## Features

- JWT authentication, refresh tokens, OAuth-ready identity, RBAC, sessions, audit-friendly service boundaries.
- Course authoring, publishing, enrollment, reviews, progress tracking, categories, and search.
- Live classes with WebRTC/Mediasoup-oriented signaling, attendance, polls, recording, whiteboard, and screen sharing surfaces.
- Video upload, HLS streaming, transcoding, thumbnails, subtitles, and MinIO-backed object storage.
- AI assistant endpoints for chat, quiz generation, summaries, flashcards, notes, and questions.
- Personalized recommendations for courses, learning paths, teachers, and similar content.
- Revenue, engagement, completion, retention, and teacher analytics surfaces.
- XP, badges, streaks, leaderboards, rewards, achievements, certificates, and QR verification.
- Coding playground API for C++, Java, Python, and JavaScript submissions.

## API

Gateway discovery:

```bash
curl http://localhost:8000/api/v1
```

AI service:

```bash
curl -X POST http://localhost:3009/api/v1/ai/summary \
  -H "Content-Type: application/json" \
  -d "{\"sourceText\":\"Dependency injection improves testability.\"}"
```

Core service routes:

```text
GET  /health
GET  /metrics
POST /api/v1/ai/chat
POST /api/v1/ai/quiz
POST /api/v1/ai/summary
POST /api/v1/ai/flashcards
POST /api/v1/ai/notes
POST /api/v1/ai/questions
GET  /api/v1/recommendation/courses
GET  /api/v1/recommendation/path
GET  /api/v1/recommendation/teachers
GET  /api/v1/recommendation/similar
GET  /api/v1/analytics/overview
POST /api/v1/certificates
GET  /api/v1/gamification/leaderboards
POST /api/v1/playground/submissions
```

## Environment

```env
NODE_ENV=development
GATEWAY_PORT=8000
AUTH_PORT=3001
USERS_PORT=3002
COURSES_PORT=3003
LIVE_PORT=3004
VIDEO_PORT=3005
PAYMENT_PORT=3006
CHAT_PORT=3007
NOTIFICATION_PORT=3008
AI_PORT=3009
RECOMMENDATION_PORT=3010
ANALYTICS_PORT=3011
CERTIFICATES_PORT=3012
GAMIFICATION_PORT=3013
PLAYGROUND_PORT=3014
MONGO_URI=mongodb://localhost:27017/learnverse_ai
REDIS_URL=redis://localhost:6379
RABBITMQ_URL=amqp://localhost:5672
MINIO_ENDPOINT=localhost:9000
MINIO_BUCKET=learnverse-videos
JWT_SECRET=change-me
JWT_REFRESH_SECRET=change-me-too
OPENAI_API_KEY=
STRIPE_SECRET_KEY=
```

## Local Setup

```bash
npm install
npm test
npm run lint
docker-compose up --build
```

Run individual services without Docker:

```bash
npm run dev:gateway
npm run dev:ai
npm run dev:recommendation
npm run dev:analytics
```

Generate the migration plan:

```bash
node src/scripts/migrate.js
```

## Deployment

Build and push images through GitHub Actions:

- `.github/workflows/ci.yml` installs, lints, tests, and collects coverage.
- `.github/workflows/docker.yml` builds gateway and AI images for GHCR.
- `.github/workflows/deploy.yml` applies Kubernetes manifests.

Manual Kubernetes deployment:

```bash
kubectl apply -f k8s/
kubectl get pods
kubectl port-forward service/learnverse-gateway 8000:8000
```

## Screenshots

Place product screenshots in `docs/screenshots/` as the web console and educator/student apps are added.

## Contribution

1. Create a branch from `main`.
2. Keep services independently runnable.
3. Add tests for service behavior and shared contracts.
4. Run `npm test` and `npm run lint`.
5. Open a pull request with a concise feature or fix summary.

## License

MIT

# Sparta

Sparta is a full-stack video and social platform built with **Spring Boot microservices** and **React** frontends. The backend handles user accounts, friend relationships, resumable video uploads, streaming, and asynchronous notifications.

## Architecture

![System architecture diagram](docs/images/architecture-diagram.jpg)

Clients (web, mobile, admin) send HTTPS requests through the **API Gateway Service**, which handles routing, JWT validation, rate limiting, CORS, and request logging. Behind the gateway, five microservices own distinct domains:

| Service | Responsibility |
|---------|----------------|
| **User Service** | Sign-up with email OTP, sign-in with JWT, friend management |
| **Uploading Service** | Resumable video upload, metadata storage, async encoding via RabbitMQ |
| **Streaming Service** | DASH video delivery from S3 via CloudFront CDN |
| **Chat Service** | Per-video group chat over WebSockets |
| **Notification Service** | Email, in-app, and push notifications from async events |

Shared infrastructure includes **PostgreSQL** (users), **MongoDB** (metadata, chat, notifications), **Redis** (OTP and sessions), **RabbitMQ** (encoding and notification queues), and **Amazon S3** (raw and encoded video). Observability is provided by ELK/Loki, Prometheus, Jaeger, and Swagger.

### Local service ports

The API Gateway routes traffic to backend services. Eureka is available for service discovery; the gateway currently uses direct URLs for local development.

| Service | Port | Responsibility |
|---------|------|----------------|
| **EurekaServer** | 8761 | Service registry (optional for local dev) |
| **GatewayService** | 8000 | API gateway, JWT validation, route proxying |
| **UserService** | 8081 | Authentication, OTP signup, friends, profiles |
| **UploadService** | 8082 | TUS resumable uploads, S3 storage, encoding jobs |
| **StreamingService** | 8083 | Video streaming and bandwidth endpoints |
| **NotificationService** | 8080 (default) | Consumes RabbitMQ events and persists notifications |

### Gateway routes

| Path prefix | Target service |
|-------------|----------------|
| `/account/**` | UserService |
| `/upload/**` | UploadService |
| `/stream/**` | StreamingService |

Swagger UI is available on each service at `/swagger-ui.html` when running locally.

## Deployment

![AWS deployment diagram](docs/images/deployment-diagram.jpg)

In production, the platform runs on **AWS** inside a VPC (`10.0.0.0/16`) across multiple availability zones:

| AWS resource | Purpose |
|--------------|---------|
| **Application Load Balancer** | HTTPS entry point for web, mobile, and admin clients |
| **Amazon ECS Cluster** | Runs Gateway, User, Uploading, Streaming, Chat, and Notification services as containers |
| **Amazon RDS (PostgreSQL)** | User and authentication data |
| **Amazon DocumentDB** | Video metadata, chat messages, and group data |
| **Amazon ElastiCache (Redis)** | OTP storage (TTL) and session cache |
| **Amazon S3** | Raw videos, encoded DASH segments, and thumbnails |
| **Amazon MQ (RabbitMQ)** | `video-encoding-queue` and `notifications-queue` |
| **Amazon SQS** | Dead-letter queue for failed messages |
| **Amazon SES / SNS** | Email and push notifications |

## Features

### Backend
- JWT-based authentication with email OTP signup and password reset
- Friend requests, search, block/unblock, and friend list management
- Resumable video uploads via the [TUS protocol](https://tus.io/)
- Asynchronous video encoding jobs through RabbitMQ
- HLS/DASH streaming from AWS S3
- Notification processing for friend-request events

### Frontends
- **`sparta/front-end`** — Main React + Vite app (auth, friends, profile, inbox)
- **`StreamingFrontend`** — Lightweight React player for streamed video (dash.js)

## Technologies

| Layer | Stack |
|-------|-------|
| Backend | Java 17, Spring Boot 3.x, Spring Cloud Gateway |
| Frontend | React, Vite, Material UI, Tailwind CSS |
| Databases | PostgreSQL (users), MongoDB (friends, uploads, notifications) |
| Caching | Redis (OTP and session data) |
| Messaging | RabbitMQ |
| Storage | AWS S3 |
| Build | Maven (backend), npm (frontend) |
| Containers | Docker Compose (partial) |

## Prerequisites

- **Java 17** and **Maven 3.8+**
- **Node.js 18+** and **npm** (for frontends)
- **PostgreSQL**, **MongoDB**, **Redis**, and **RabbitMQ** running locally or reachable remotely
- **AWS S3** credentials for upload and streaming services (see each service's `application.properties`)
- **SMTP** credentials for OTP emails (UserService)

Setup guides for cloud infrastructure are in the service directories (e.g. `UserService/AWS_RDS_SETUP_GUIDE.md`, `UserService/REDIS_CLOUD_SETUP_GUIDE.md`).

## Getting started

### 1. Configure services

Copy and update `application.properties` in each microservice with your database, Redis, RabbitMQ, S3, and mail credentials before starting.

### 2. Start infrastructure

Ensure PostgreSQL, MongoDB, Redis, and RabbitMQ are running. Default RabbitMQ connection is `localhost:5672` (guest/guest).

### 3. Run backend services

Start each service from its directory:

```bash
# Service registry (optional)
cd EurekaServer && mvn spring-boot:run

# Core services
cd UserService && mvn spring-boot:run
cd UploadService && mvn spring-boot:run
cd StreamingService && mvn spring-boot:run
cd GatewayService && mvn spring-boot:run
cd NotificationService && mvn spring-boot:run
```

Recommended startup order: infrastructure → UserService → UploadService / StreamingService → NotificationService → GatewayService.

### 4. Run frontends

**Main application**

```bash
cd sparta/front-end
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8081
VITE_GATEWAY_URL=http://localhost:8000
```

```bash
npm run dev
```

**Streaming player**

```bash
cd StreamingFrontend
npm install
npm run dev
```

### 5. Docker Compose (partial)

A `docker-compose.yml` is provided for Eureka, UserService, and GatewayService:

```bash
docker compose up --build
```

Upload, streaming, and notification services are not yet included in Compose and must be run manually or extended.

## Project structure

```
sparta_backend/
├── EurekaServer/           # Service discovery
├── GatewayService/         # API gateway and JWT filter
├── UserService/            # Auth, friends, user management
├── UploadService/          # TUS uploads, S3, encoding queue
├── StreamingService/       # Video streaming
├── NotificationService/    # RabbitMQ notification consumer
├── sparta/front-end/       # Main React application
├── StreamingFrontend/      # Video streaming UI
├── docs/images/            # Architecture and deployment diagrams
├── docker-compose.yml
├── API_DOCUMENTATION.md    # Auth API reference
└── INTEGRATION_SUMMARY.md  # Frontend–backend integration notes
```

## Documentation

| Document | Description |
|----------|-------------|
| [API_DOCUMENTATION.md](API_DOCUMENTATION.md) | UserService authentication endpoints |
| [INTEGRATION_SUMMARY.md](INTEGRATION_SUMMARY.md) | Friend service frontend integration |
| `UserService/SWAGGER_DOCUMENTATION.md` | UserService Swagger guide |
| `GatewayService/SWAGGER_DOCUMENTATION.md` | Gateway Swagger guide |
| `sparta/front-end/FRONTEND_INTEGRATION_GUIDE.md` | Frontend developer guide |

## Testing

Run unit and integration tests per service:

```bash
cd UserService && mvn test
cd GatewayService && mvn test
cd UploadService && mvn test
cd StreamingService && mvn test
cd NotificationService && mvn test
```

Frontend tests (main app):

```bash
cd sparta/front-end && npm test
```

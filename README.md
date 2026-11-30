# Nexora — AI-Powered Job Portal

A full-stack microservices-based job portal built with **Spring Boot**, **Spring Cloud**, **Apache Kafka**, **Redis**, **PostgreSQL**, **Groq AI**, and **React + Vite**.

---

## Architecture & Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Redux Toolkit (`frontend/`)
- **API Gateway & Service Discovery:** Spring Cloud Gateway MVC (`9000`), Netflix Eureka (`8761`), Spring Cloud Config Server (`8888`)
- **Microservices (`backend/services/`):**
  - `job-portal-user-service` (`9001`) — Auth, Users, Platform Settings
  - `job-portal-company-service` (`9002`) — Company profiles & verification
  - `job-portal-job-service` (`9003`) — Job postings, metadata & Redis caching
  - `job-portal-application-service` (`9004`) — Job applications & status tracking
  - `job-portal-notification-service` (`9005`) — Kafka-driven email notifications
  - `job-portal-preference-service` (`9008`) — User job preferences
  - `job-portal-resume-service` (`9009`) — Resume builder & templates
  - `job-portal-ai-service` (`9010`) — AI resume summary, matching & screening (Groq)
- **Infrastructure:** PostgreSQL 16 (per-service databases), Redis 7, Zookeeper & Kafka

---

## Prerequisites

- **Docker Desktop** (running)
- **Node.js 18+** & **npm**
- **Java 17** & **Maven** *(only needed if rebuilding backend services locally)*

---

## 1. Environment Setup

### Backend / Docker (`docker/.env`)
Copy `docker/.env.example` to `docker/.env` and fill in your credentials:

```bash
cp docker/.env.example docker/.env
```

Required variables in `docker/.env`:
```env
DB_PASSWORD=your_db_password_here
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_gmail_app_password_here
GROQ_API_KEY=gsk_your_groq_api_key_here
```

> Get a free Groq API key from [console.groq.com/keys](https://console.groq.com/keys).

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:

```bash
cp frontend/.env.example frontend/.env
```

Set `VITE_API_BASE_URL` to the API Gateway URL (`http://localhost:9000`) and configure Cloudinary for profile/resume image uploads:
```env
VITE_API_BASE_URL=http://localhost:9000
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_unsigned_upload_preset
```

> In [Cloudinary Dashboard](https://cloudinary.com/), copy your **Cloud Name** and create an **Unsigned Upload Preset** under *Settings → Upload → Upload presets*.

---

## 2. Start Backend Services (Docker)

```bash
cd docker
docker compose up -d userdb companydb jobdb applicationdb preferencedb resumedb zookeeper kafka discovery config-server gateway user-service company-service job-service application-service notification-service preference-service resume-service ai-service redis
```

> Wait ~30–60 seconds for all services to register with Eureka (`http://localhost:8761`).

---

## 3. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 4. Default Admin Login

On first startup, `user-service` seeds a default admin account and platform settings:

- **Email:** `codewithharshit@gmail.com`
- **Password:** `codewithharshit`

---

## Service URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| API Gateway | http://localhost:9000 |
| Eureka Dashboard | http://localhost:8761 |
| Config Server | http://localhost:8888 |

---

## Rebuilding a Backend Service

If you modify Java code in any service (e.g., `job-portal-user-service` or `job-portal-gateway`), rebuild its Docker image with Maven Jib and recreate the container:

```bash
cd backend/services/job-portal-user-service
mvn compile jib:dockerBuild

cd ../../../docker
docker compose up -d --force-recreate --no-deps user-service
```

---

## Stopping Everything

1. **Frontend:** Press `Ctrl + C` in the `npm run dev` terminal.
2. **Docker containers** *(preserves database volumes)*:
   ```bash
   cd docker
   docker compose down
   ```

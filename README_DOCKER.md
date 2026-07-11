# YouTube AI Platform - Docker Containerization Guide

This guide details how to build, run, and deploy the YouTube AI Platform using Docker and Docker Compose. The platform contains a Java Spring Boot 3.5.x backend and a Vite-React frontend served through Nginx.

---

## 1. Prerequisites

Ensure you have the following installed on your machine:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows or macOS) or Docker Engine (Linux).
- [Docker Compose](https://docs.docker.com/compose/install/) (included with Docker Desktop).

---

## 2. Environment Variables

The backend requires several configuration parameters supplied as environment variables. Copy your active values or create a `.env` file in the project root folder:

| Variable | Description | Example |
|---|---|---|
| `SPRING_DATASOURCE_URL` | PostgreSQL (Neon) Database URL | `jdbc:postgresql://ep-example.neon.tech/youtube_ai?sslmode=require` |
| `SPRING_DATASOURCE_USERNAME`| PostgreSQL Database Username | `neon_admin` |
| `SPRING_DATASOURCE_PASSWORD`| PostgreSQL Database Password | `securePassword123` |
| `JWT_SECRET` | Secret signature for authorization JWT tokens | `your-secure-jwt-secret-string-at-least-256-bits` |
| `GEMINI_API_KEY` | Google Gemini API key | `AIzaSy...` |
| `GEMINI_MODEL` | Gemini AI model version | `gemini-3.5-flash` |
| `YOUTUBE_API_KEY` | (Optional) YouTube Data API v3 key | `AIzaSy...` |

> [!IMPORTANT]
> Do not commit files containing real secrets (like your `.env` file) to version control.

---

## 3. Running Locally with Docker Compose

Running with Docker Compose builds the Docker images and handles routing between services using an embedded Nginx proxy.

### 3.1 Start Services
Load your environment variables and launch the services:
```bash
# Load environment variables and start in detached (background) mode
docker compose up --build -d
```

### 3.2 Access the Application
- **Frontend App**: [http://localhost](http://localhost) (port 80)
- **Backend API**: [http://localhost:8080](http://localhost:8080)
- **Swagger Documentation**: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

### 3.3 Stop Services
To clean up and shut down the containers:
```bash
docker compose down
```

---

## 4. Manual Docker Build & Run (Single Container)

If you prefer to build and test the containers separately:

### 4.1 Backend Service
Build the backend container:
```bash
docker build -t youtube-ai-backend ./backend
```
Run the backend container (binding port 8080 and injecting environment variables):
```bash
docker run -d -p 8080:8080 \
  -e SPRING_DATASOURCE_URL="jdbc:postgresql://..." \
  -e SPRING_DATASOURCE_USERNAME="..." \
  -e SPRING_DATASOURCE_PASSWORD="..." \
  -e JWT_SECRET="..." \
  -e GEMINI_API_KEY="..." \
  -e GEMINI_MODEL="gemini-3.5-flash" \
  --name backend-instance \
  youtube-ai-backend
```

### 4.2 Frontend Service
During standalone frontend builds, you must specify the backend URL using the `VITE_API_BASE_URL` build argument:
```bash
docker build -t youtube-ai-frontend --build-arg VITE_API_BASE_URL="http://localhost:8080" ./frontend
```
Run the frontend:
```bash
docker run -d -p 80:80 --name frontend-instance youtube-ai-frontend
```

---

## 5. Render Deployment Guide

Both services are fully optimized for direct deployment to [Render](https://render.com) using Docker.

### 5.1 Backend Deployment (Web Service)
1. Log in to your Render Dashboard and create a new **Web Service**.
2. Connect your Git repository.
3. Select **Docker** as the runtime.
4. Set the **Root Directory** to `backend`.
5. Under **Environment Variables**, add:
   - `SPRING_DATASOURCE_URL`
   - `SPRING_DATASOURCE_USERNAME`
   - `SPRING_DATASOURCE_PASSWORD`
   - `JWT_SECRET`
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL` (e.g., `gemini-3.5-flash`)
6. Render automatically assigns a dynamic port using the `$PORT` environment variable. The backend Dockerfile uses an entrypoint wrapper `java -Dserver.port=${PORT:-8080} -jar app.jar` to automatically bind to Render's assigned port.

### 5.2 Frontend Deployment (Web Service)
1. Create a new **Web Service** on Render.
2. Connect your Git repository.
3. Select **Docker** as the runtime.
4. Set the **Root Directory** to `frontend`.
5. Under **Advanced**, add a **Build Argument**:
   - Key: `VITE_API_BASE_URL`
   - Value: `https://your-backend-service-url.onrender.com` (Your deployed Render backend URL)
6. Save and deploy. Render builds the React app with this backend endpoint baked in and Nginx hosts it.

---

## 6. Troubleshooting

### 6.1 Database Connection Failures
- **Symptom**: Backend container exits with `HikariPool-1 - Connection pool initialization failed`.
- **Solution**: Verify that `SPRING_DATASOURCE_URL` is correct and resolves. Ensure the host database (Neon) allows connections from the container's IP (check firewall/security group settings).

### 6.2 Port Conflicts
- **Symptom**: Error `port is already allocated` when running `docker compose up`.
- **Solution**: Make sure there are no other services running on port 8080 or 80 on your host system. Stop any local Tomcat, Nginx, or node servers, and retry.

export const docs = {
  prerequisites: [
    { name: "Java", version: "21+", description: "Backend runtime" },
    { name: "Node.js", version: "18+", description: "Frontend runtime" },
    { name: "PostgreSQL", version: "14+", description: "Database (or use Docker)" },
    { name: "Maven", version: "3.9+", description: "Backend build tool" },
    { name: "Docker", version: "24+", description: "Optional — for containerized deployment" },
  ],

  envVars: [
    { key: "SPRING_DATASOURCE_URL", required: true, example: "jdbc:postgresql://localhost:5432/youtube_ai_db", description: "PostgreSQL connection URL" },
    { key: "SPRING_DATASOURCE_USERNAME", required: true, example: "postgres", description: "Database username" },
    { key: "SPRING_DATASOURCE_PASSWORD", required: true, example: "your-password", description: "Database password" },
    { key: "JWT_SECRET", required: true, example: "your-secure-256-bit-secret-string", description: "Secret key for signing JWT tokens" },
    { key: "GEMINI_API_KEY", required: true, example: "AIzaSy...", description: "Google Gemini API key for AI features" },
    { key: "GEMINI_MODEL", required: false, example: "gemini-3.5-flash", description: "Gemini model version (defaults to gemini-3.5-flash)" },
    { key: "YOUTUBE_API_KEY", required: false, example: "AIzaSy...", description: "YouTube Data API v3 key for video metadata" },
    { key: "VITE_API_BASE_URL", required: false, example: "http://localhost:8080", description: "Backend URL for the frontend to connect to" },
  ],

  commands: {
    backend: [
      { cmd: "cd backend", desc: "Navigate to backend directory" },
      { cmd: "./mvnw spring-boot:run", desc: "Start backend on port 8080" },
      { cmd: "./mvnw clean package", desc: "Build production JAR" },
      { cmd: "java -jar target/backend-0.0.1-SNAPSHOT.jar", desc: "Run built JAR" },
    ],
    frontend: [
      { cmd: "cd frontend", desc: "Navigate to frontend directory" },
      { cmd: "npm install", desc: "Install dependencies" },
      { cmd: "npm run dev", desc: "Start dev server on port 5173" },
      { cmd: "npm run build", desc: "Build for production" },
    ],
    docker: [
      { cmd: "docker compose up --build -d", desc: "Build and start all services" },
      { cmd: "docker compose down", desc: "Stop and remove containers" },
      { cmd: "docker build -t youtube-ai-backend ./backend", desc: "Build backend image only" },
      { cmd: "docker build -t youtube-ai-frontend --build-arg VITE_API_BASE_URL=\"http://localhost:8080\" ./frontend", desc: "Build frontend image with API URL" },
    ],
  },

  folderStructure: `youtube-ai-platform/
├── backend/
│   ├── src/main/java/com/youtubeai/backend/
│   │   ├── ai/              # Gemini AI integration
│   │   ├── auth/            # Authentication controller & service
│   │   ├── bookmark/        # Bookmark CRUD
│   │   ├── chat/            # AI chat sessions & messages
│   │   ├── dashboard/       # Dashboard & learning progress
│   │   ├── notes/           # Notes CRUD
│   │   ├── quiz/            # Quiz generation & attempts
│   │   ├── security/        # JWT filter, provider, user details
│   │   ├── summary/         # AI summary generation
│   │   ├── transcript/      # Transcript import & management
│   │   ├── translation/     # Multilingual translation
│   │   ├── user/            # User entity & profile
│   │   ├── video/           # Video import & library
│   │   └── youtube/         # YouTube API client & transcript fetcher
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components (ai, auth, dashboard, etc.)
│   │   ├── context/        # Auth, User, Learning, Theme, Toast contexts
│   │   ├── hooks/           # useAuth, useInView, useToast, etc.
│   │   ├── pages/           # 14 page components
│   │   ├── routes/          # Protected & public route wrappers
│   │   ├── services/        # API service layer (Axios)
│   │   └── utils/           # Text & video utilities
│   ├── public/media/        # AI background video assets
│   └── package.json
├── docker-compose.yml
├── README.md
└── .env`,

  deployment: {
    render: [
      "Create a new Web Service on Render and connect your Git repository",
      "Select Docker as the runtime",
      "Set the Root Directory to 'backend' for the API service",
      "Add environment variables: SPRING_DATASOURCE_URL, SPRING_DATASOURCE_USERNAME, SPRING_DATASOURCE_PASSWORD, JWT_SECRET, GEMINI_API_KEY, GEMINI_MODEL",
      "For the frontend, set Root Directory to 'frontend' and add a build argument VITE_API_BASE_URL pointing to your deployed backend URL",
      "Render auto-binds the port via $PORT — the backend Dockerfile handles this automatically",
    ],
  },
};

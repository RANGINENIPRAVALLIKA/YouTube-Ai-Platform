export const techStack = {
  frontend: {
    title: "Frontend",
    description:
      "A modern React 19 single-page application built with Vite, featuring a glassmorphic dark-themed UI, context-based state management, lazy-loaded routes, and scroll-reveal animations.",
    technologies: [
      { name: "React 19", category: "Framework" },
      { name: "Vite 6", category: "Build Tool" },
      { name: "Tailwind CSS 3.4", category: "Styling" },
      { name: "React Router 7", category: "Routing" },
      { name: "Axios", category: "HTTP Client" },
      { name: "Lucide Icons", category: "Iconography" },
    ],
  },
  backend: {
    title: "Backend",
    description:
      "A Spring Boot 3.5 REST API running on Java 21, with domain-driven module organization, Spring Data JPA for persistence, WebFlux for reactive AI API calls, and Springdoc OpenAPI for auto-generated documentation.",
    technologies: [
      { name: "Java 21", category: "Language" },
      { name: "Spring Boot 3.5.16", category: "Framework" },
      { name: "Spring Security", category: "Authentication" },
      { name: "Spring Data JPA", category: "ORM" },
      { name: "Spring WebFlux", category: "Reactive Client" },
      { name: "Lombok", category: "Boilerplate Reduction" },
      { name: "Springdoc OpenAPI", category: "API Docs" },
      { name: "Maven", category: "Build Tool" },
    ],
  },
  database: {
    title: "Database",
    description:
      "PostgreSQL serves as the primary relational database with Hibernate managing schema evolution in auto-update mode. All entities use UUID primary keys and per-user data isolation.",
    technologies: [
      { name: "PostgreSQL", category: "Database" },
      { name: "Hibernate", category: "ORM" },
      { name: "HikariCP", category: "Connection Pool" },
    ],
  },
  authentication: {
    title: "Authentication",
    description:
      "Custom JWT implementation using HMAC-SHA256 signing. A stateless Spring Security filter chain validates tokens on every request, with BCrypt password encoding and a custom authentication entry point for unauthorized responses.",
    technologies: [
      { name: "JWT (HMAC-SHA256)", category: "Token" },
      { name: "BCrypt", category: "Password Hashing" },
      { name: "Spring Security", category: "Filter Chain" },
    ],
  },
  ai: {
    title: "AI Integration",
    description:
      "Google Gemini powers all AI features. The backend communicates with Gemini's generative language API through Spring WebFlux WebClient, with configurable timeouts, retry logic, and structured prompt engineering for each feature type.",
    technologies: [
      { name: "Google Gemini", category: "AI Provider" },
      { name: "Spring WebFlux", category: "API Client" },
      { name: "Prompt Builder", category: "Prompt Engineering" },
    ],
  },
  external: {
    title: "External APIs",
    description:
      "The YouTube Data API v3 provides video metadata during import, while a custom transcript fetcher retrieves captions through YouTube's internal timedtext and Innertube endpoints — supporting multiple caption formats.",
    technologies: [
      { name: "YouTube Data API v3", category: "Video Metadata" },
      { name: "YouTube Timedtext", category: "Caption Fetching" },
    ],
  },
  deployment: {
    title: "Deployment",
    description:
      "Fully containerized with Docker and Docker Compose. The frontend is served via Nginx with a reverse proxy to the backend. Both services are optimized for Render deployment with dynamic port binding.",
    technologies: [
      { name: "Docker", category: "Containerization" },
      { name: "Docker Compose", category: "Orchestration" },
      { name: "Nginx", category: "Reverse Proxy" },
      { name: "Render", category: "Cloud Platform" },
    ],
  },
};

export const apiEndpoints = [
  { method: "POST", path: "/api/auth/register", description: "Register a new user account" },
  { method: "POST", path: "/api/auth/login", description: "Authenticate and receive JWT token" },
  { method: "POST", path: "/api/videos", description: "Import a YouTube video" },
  { method: "GET", path: "/api/videos", description: "List user's video library" },
  { method: "GET", path: "/api/videos/{id}", description: "Get a specific video" },
  { method: "PUT", path: "/api/videos/{id}", description: "Update video metadata" },
  { method: "DELETE", path: "/api/videos/{id}", description: "Remove a video" },
  { method: "GET", path: "/api/videos/search", description: "Search videos by query" },
  { method: "POST", path: "/api/transcripts", description: "Create a transcript" },
  { method: "POST", path: "/api/transcripts/import", description: "Import transcript from YouTube" },
  { method: "POST", path: "/api/transcripts/manual", description: "Save a manually entered transcript" },
  { method: "GET", path: "/api/transcripts", description: "List all transcripts" },
  { method: "GET", path: "/api/transcripts/{videoId}", description: "Get transcript for a video" },
  { method: "PUT", path: "/api/transcripts/{videoId}", description: "Update a transcript" },
  { method: "DELETE", path: "/api/transcripts/{videoId}", description: "Delete a transcript" },
  { method: "POST", path: "/api/summaries", description: "Create a summary manually" },
  { method: "POST", path: "/api/summaries/generate", description: "Generate AI summary via Gemini" },
  { method: "GET", path: "/api/summaries/{transcriptId}", description: "List summaries for a transcript" },
  { method: "DELETE", path: "/api/summaries/{id}", description: "Delete a summary" },
  { method: "POST", path: "/api/translations", description: "Create a translation manually" },
  { method: "POST", path: "/api/translations/generate", description: "Generate AI translation via Gemini" },
  { method: "GET", path: "/api/translations/{transcriptId}", description: "List translations for a transcript" },
  { method: "DELETE", path: "/api/translations/{id}", description: "Delete a translation" },
  { method: "POST", path: "/api/quizzes", description: "Create a quiz manually" },
  { method: "POST", path: "/api/quizzes/generate", description: "Generate AI quiz via Gemini" },
  { method: "GET", path: "/api/quizzes", description: "List quizzes" },
  { method: "GET", path: "/api/quizzes/{id}", description: "Get a specific quiz" },
  { method: "POST", path: "/api/quizzes/{id}/attempts", description: "Submit a quiz attempt" },
  { method: "GET", path: "/api/quizzes/attempts", description: "Get quiz attempt history" },
  { method: "DELETE", path: "/api/quizzes/{id}", description: "Delete a quiz" },
  { method: "POST", path: "/api/chat/sessions", description: "Create a chat session" },
  { method: "GET", path: "/api/chat/sessions", description: "List chat sessions" },
  { method: "GET", path: "/api/chat/sessions/{id}/messages", description: "Get messages in a session" },
  { method: "POST", path: "/api/chat/sessions/{id}/messages", description: "Send a message and get AI reply" },
  { method: "DELETE", path: "/api/chat/sessions/{id}", description: "Delete a chat session" },
  { method: "POST", path: "/api/notes", description: "Create a note" },
  { method: "GET", path: "/api/notes", description: "List and search notes" },
  { method: "PUT", path: "/api/notes/{id}", description: "Update a note" },
  { method: "DELETE", path: "/api/notes/{id}", description: "Delete a note" },
  { method: "POST", path: "/api/bookmarks", description: "Create a bookmark" },
  { method: "GET", path: "/api/bookmarks", description: "List and search bookmarks" },
  { method: "DELETE", path: "/api/bookmarks/{id}", description: "Delete a bookmark" },
  { method: "GET", path: "/api/dashboard", description: "Get dashboard overview" },
  { method: "POST", path: "/api/dashboard/progress", description: "Update learning progress" },
];

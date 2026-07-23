export const about = {
  problem:
    "YouTube is the largest video learning library on the planet, yet passively watching videos is inefficient. Learners struggle to retain information, navigate long lectures, overcome language barriers, and test their understanding. There is no unified platform that transforms a YouTube video into a complete interactive learning experience — transcripts, summaries, quizzes, translations, and conversational AI — in one place.",

  objectives: [
    "Build a full-stack platform that transforms any YouTube video into an interactive learning experience",
    "Auto-extract transcripts and make them searchable, editable, and timestamp-navigable",
    "Generate AI-powered summaries in four formats to suit different learning styles",
    "Create AI-generated quizzes from video transcripts for active recall and self-assessment",
    "Break language barriers with multilingual translation of transcripts into nine languages",
    "Enable conversational AI chat grounded in video transcripts for contextual learning",
    "Track learning progress with analytics, notes, and bookmarks for a personalized journey",
  ],

  challenges: [
    "Integrating Google Gemini's API reliably with retry logic, timeout handling, and structured prompt engineering across four distinct AI features",
    "Fetching YouTube transcripts without an official API by reverse-engineering YouTube's internal caption endpoints and handling multiple caption formats",
    "Implementing stateless JWT authentication from scratch with HMAC-SHA256 signing, custom Spring Security filters, and per-user data isolation",
    "Designing a responsive glassmorphic UI with smooth animations that performs well across devices while maintaining accessibility",
    "Managing ten domain modules with clean separation of concerns — controllers, services, repositories, entities, DTOs, and mappers — without creating tight coupling",
  ],

  solutions: [
    "A modular Spring Boot backend with domain-driven package structure, where each feature (auth, video, transcript, summary, translation, quiz, chat, notes, bookmarks, dashboard) is self-contained with its own controller, service, repository, entity, and DTOs",
    "A custom Gemini integration layer using Spring WebFlux WebClient with configurable timeouts, max retries, and a PromptBuilder that constructs feature-specific prompts for summaries, translations, quizzes, and chat",
    "A custom YouTube transcript fetcher that retrieves captions through YouTube's timedtext and Innertube endpoints, supporting multiple caption formats and graceful fallbacks",
    "A hand-built JWT security system with custom JwtAuthenticationFilter, JwtAuthenticationProvider, and JwtService — no third-party JWT library, just pure HMAC-SHA256 signing",
    "A React 19 frontend with context-based state management (Auth, User, Learning, Theme, Toast), lazy-loaded routes, IntersectionObserver scroll reveals, and a fully responsive glassmorphic design system",
  ],

  architecture:
    "The platform follows a classic three-tier architecture. The React frontend communicates with the Spring Boot REST API over Axios, which in turn persists data to PostgreSQL and calls external services (Gemini AI, YouTube Data API). JWT tokens carry user identity across every request. The backend is organized into ten domain modules, each with a strict controller-service-repository layering. AI requests flow through a shared AIService that delegates to GeminiService, which uses WebFlux WebClient for non-blocking API calls.",

  future: [
    "Voice-based AI assistant for hands-free learning interaction",
    "AI-generated flashcards from video transcripts for spaced repetition",
    "Mind map creation from video content for visual learners",
    "PDF export of summaries, notes, and quiz results",
    "Mobile application for learning on the go",
    "Collaborative learning with shared notes and group quizzes",
    "Playlist learning mode for multi-video course generation",
    "Course generation from entire YouTube playlists",
  ],

  story:
    "Built as a B.Tech AI & ML project at Anurag University by Rangineni Pravallika, this platform started with a simple question: why is watching educational videos still a passive experience? The answer became a full-stack application that combines modern web technologies with Google Gemini AI to create a learning experience that adapts to how people actually learn — through reading, summarizing, testing, translating, and conversing. Every feature was designed to solve a real problem faced by students and self-learners, from language barriers to lack of self-assessment tools.",
};

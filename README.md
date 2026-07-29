# Study Assistant Web Application

## Project Overview
The Study Assistant is a full-stack, production-quality web application designed to help users learn any topic efficiently. Users can enter a topic or paste study notes, and the application leverages AI (Google Gemini) to instantly generate interactive flashcards and a multiple-choice quiz. 

Unlike a chatbot, this application focuses on extracting structured data (JSON) from an LLM and rendering it into a beautiful, interactive, and highly robust React UI.

## Features
- **AI-Powered Generation:** Instantly creates 5 flashcards and 5 MCQ questions based on user input.
- **Interactive Flashcards:** 3D flip animations using Framer Motion.
- **Interactive Quiz:** Real-time scoring and feedback, with the ability to retry.
- **Robust Error Handling:** Strict Zod schema validation on AI responses. Fallback UI for malformed JSON, network errors, and timeouts.
- **Race Condition Prevention:** Utilizes `AbortController` to cancel stale requests if a user double-clicks the generate button.
- **Data Persistence:** Automatically saves generated study materials and the current theme to `localStorage`.
- **Modern UI/UX:** Built with Tailwind CSS, featuring a responsive SaaS design, soft shadows, glassmorphism elements, and a Dark Mode toggle.
- **Accessibility:** Keyboard navigable, proper contrast ratios, and interactive states.

## Architecture
The project is split into a cleanly decoupled frontend and backend:

### Frontend (React 19 + Vite)
- **`components/`**: Reusable UI elements (Navbar, InputSection, FlashCard, Quiz, Loader, ErrorState, EmptyState).
- **`hooks/`**: Custom hook (`useGenerateContent.js`) encapsulating the fetch logic, abort controllers, timeouts, and state management.
- **`utils/`**: Helper functions, notably `parseAIResponse.js` and Zod `validators.js` for strict schema enforcement.
- **Styling**: Tailwind CSS with custom 3D utilities in `index.css`.

### Backend (Node.js + Express)
- **`server.js`**: Express server setup with CORS, JSON body parsing, and global error handling.
- **`routes/generate.js`**: API endpoint to receive user requests.
- **`services/llm.js`**: Service layer integrating with the `@google/genai` SDK. Implements prompt engineering to enforce strict JSON output from the LLM.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- A Google Gemini API Key (or Groq if modifying the LLM service).

### Environment Variables
In the `backend/` directory, create a `.env` file (one is already provided as a template) and add your API key:
```env
PORT=5000
GEMINI_API_KEY=your_actual_api_key_here
```

### How to Run Backend
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
   *The server will run on http://localhost:5000*

### How to Run Frontend
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The app will be available on http://localhost:5173*

## AI Usage Note & Strict JSON Validation
This project specifically tackles the challenge of **unreliable AI output**. The LLM service is explicitly prompted to return *only* JSON matching a predefined schema. 
On the client side, we implement defensive programming:
1. `JSON.parse` is wrapped in a `try/catch` block.
2. The parsed object is passed through a strict `Zod` schema which validates array lengths, option counts, and index bounds.
3. If the AI returns markdown, malformed JSON, or missing keys, the app catches the error gracefully and displays a user-friendly `ErrorState` card instead of crashing.

## Known Limitations
- The current timeout for AI generation is set to 30 seconds. Very complex topics might sometimes exceed this on slower LLM models.
- The `gemini-2.5-flash` model is used for speed, but extremely niche topics might yield less accurate multiple-choice options.

## Time Spent
Approximately 7-8 hours spent on architecture, strict validation implementation, prompt engineering, and UI/UX polish.

## Future Improvements
- Add authentication (e.g., Firebase or Clerk) to save study sets to a database.
- Implement spaced repetition algorithms for the flashcards.
- Allow users to export study materials as PDF or JSON.
- Support more formats (e.g., fill-in-the-blank questions, matching).

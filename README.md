# Papertrail AI — Document Assistant

A starter full-stack RAG application. Upload text-based PDFs, index their contents in PostgreSQL/pgvector, and ask questions with source page references.

## Requirements

- Java 25 and Maven (or Maven Wrapper)
- Node.js 20+
- Docker Desktop
- An OpenAI API key (chat and embeddings incur provider usage costs)

## Start PostgreSQL with pgvector

From this directory:

```powershell
docker compose up -d
```

## Configure the API key

Copy `.env.example` to `.env` and add your key. Spring Boot does not automatically load `.env`; set the variables in your terminal before starting the backend, or configure them in your IDE's Run Configuration.

PowerShell example:

```powershell
$env:OPENAI_API_KEY = "your-key"
$env:DATABASE_URL = "jdbc:postgresql://localhost:5433/assistant"
$env:DATABASE_USERNAME = "assistant"
$env:DATABASE_PASSWORD = "assistant"
```

## Start the backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

If there is no Maven Wrapper, use `mvn spring-boot:run`.

## Start the frontend

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`). Upload a text-based PDF, wait for indexing, then ask questions in the chat.

## API

- `POST /api/documents` — multipart form-data field `file` containing a PDF (maximum 20 MB)
- `POST /api/chat` — JSON body such as `{ "question": "What are the key points?" }`

Chat answers are grounded in the five most relevant retrieved chunks. The API returns their filenames, page numbers, and short excerpts. Chat messages are persisted in PostgreSQL; vector chunks are stored in pgvector.

## Notes

- Scanned/image-only PDFs need OCR; this starter extracts embedded PDF text with PDFBox.
- The first request to the vector store creates its schema. The PostgreSQL image includes the pgvector extension.
- The demo has no authentication or per-user document isolation. Do not expose it publicly with private documents until access control is added.
- To use a different model provider or embedding dimensions, update the Spring AI dependencies and `application.yml` together.

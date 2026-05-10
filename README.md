# 🚀 AI-Powered Document & Multimedia Q&A Web Application

![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green?logo=fastapi)
![React](https://img.shields.io/badge/React-18.2-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-7-green?logo=mongodb)
![Docker](https://img.shields.io/badge/Docker-Supported-blue?logo=docker)
![License](https://img.shields.io/badge/License-MIT-green)

## Overview

A sophisticated full-stack web application that leverages cutting-edge artificial intelligence and Large Language Models (LLMs) to provide intelligent document and multimedia comprehension. Users can upload PDF documents, audio files, and video content, then interact with this multimedia content through an advanced AI-powered chatbot.

**Live Features:**
- ✅ File Upload (PDF, Audio, Video)
- ✅ AI-Powered Chat
- ✅ Document Summarization
- ✅ Transcript Generation
- ✅ Semantic Search with Vector Embeddings
- ✅ User Authentication
- ✅ Responsive UI with Dark Theme

---

## 🎯 Quick Start (5 Minutes)

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB (Docker recommended)

### Step 1: Clone & Setup

```bash
# Clone repository
git clone https://github.com/jegan-S-BSCIT/ai-powered-qa-web-app.git
cd ai-powered-qa-web-app

# Copy environment file
cp .env.example .env
```

### Step 2: Start Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Start MongoDB (in new terminal)
docker-compose up -d  # or run mongod locally

# Run backend
uvicorn app.main:app --reload --port 8000
```

Backend runs at: `http://localhost:8000`

### Step 3: Start Frontend

```bash
# In new terminal
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 📖 Full Documentation

### For Setup Details
👉 **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete step-by-step setup instructions

### For Deployment
👉 **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Docker, Heroku, AWS, DigitalOcean

---

## 🌟 Key Features

### 1. Multi-Format File Upload
- 📄 PDF Documents
- 🎵 Audio Files (MP3, WAV, M4A)
- 🎬 Video Files (MP4, WebM, MOV)
- Progress tracking for large files
- Secure validation and storage via Cloudinary

### 2. AI-Powered Chat
- Ask questions about uploaded content
- Multi-turn conversation support
- Context-aware responses
- Multiple LLM providers (OpenAI, Groq)
- Real-time message streaming

### 3. Intelligent Processing
- **PDF Processing**: Extract text and metadata
- **Audio Transcription**: Convert speech to text using Whisper AI
- **Video Handling**: Extract and transcribe audio tracks
- **Text Summarization**: Auto-generate document summaries
- **Timestamp Detection**: Find and navigate to key moments

### 4. Semantic Search
- FAISS vector database for similarity search
- Finds relevant content without exact keywords
- Chunked processing for large documents
- Fast retrieval and ranking

### 5. User Management
- Secure JWT authentication
- Personal file storage
- Session management
- Access control

### 6. Beautiful UI
- 🌙 Dark theme with modern glassmorphism
- 📱 Fully responsive design
- ✨ Smooth animations (Framer Motion)
- 🎨 Tailwind CSS styling
- ⚡ Lightning-fast performance

---

## 🏗️ Architecture

### Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                              │
│  React 18 + Vite + Tailwind CSS + Framer Motion            │
│  Components: 15+ Reusable UI Components                     │
│  State Management: Zustand                                  │
│  HTTP Client: Axios                                         │
└────────────────────┬────────────────────────────────────────┘
                     │ API
┌────────────────────▼────────────────────────────────────────┐
│                      Backend                                 │
│  FastAPI + Python 3.10+ + Uvicorn                           │
│  Routes: Auth, Upload, Chat, Summaries, Timestamps          │
│  Services: Document, AI, Transcription, Embedding           │
│  Auth: JWT with Passlib/Bcrypt                              │
└────────────────────┬────────────────────────────────────────┘
                     │ Queries
┌────────────────────▼────────────────────────────────────────┐
│                    Database                                  │
│  MongoDB 7 (Document Store)                                 │
│  FAISS (Vector Search)                                      │
│  Cloudinary (File Storage)                                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
ai-powered-qa-web-app/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app
│   │   ├── config.py            # Configuration
│   │   ├── database.py          # DB connection
│   │   ├── schemas.py           # Pydantic models
│   │   ├── routes/              # API endpoints
│   │   │   ├── auth.py          # Authentication
│   │   │   ├── uploads.py       # File uploads
│   │   │   ├── chat.py          # Chat endpoint
│   │   │   ├── summaries.py     # Summaries
│   │   │   └── timestamps.py    # Timestamps
│   │   ├── services/            # Business logic
│   │   │   ├── openai_service.py
│   │   │   ├── groq_service.py
│   │   │   ├── document_service.py
│   │   │   ├── embedding_service.py
│   │   │   └── cloudinary_service.py
│   │   └── utils/               # Utilities
│   │       ├── auth.py          # JWT/auth
│   │       ├── file_handler.py
│   │       └── audio_processor.py
│   ├── requirements.txt         # Python dependencies
│   └── .env                     # Configuration (use .env.example)
│
├── frontend/
│   ├── src/
│   │   ├── components/          # 15+ reusable components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   └── ...
│   │   ├── pages/               # 8 page components
│   │   │   ├── Landing.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Upload.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── Summaries.jsx
│   │   │   ├── Timestamps.jsx
│   │   │   ├── Media.jsx
│   │   │   └── Settings.jsx
│   │   ├── utils/               # Utilities
│   │   │   ├── api.js           # API client
│   │   │   ├── constants.js     # App constants
│   │   │   └── helpers.js       # Helper functions
│   │   ├── stores/              # Zustand stores
│   │   ├── hooks/               # Custom hooks
│   │   ├── App.jsx              # Main component
│   │   └── main.jsx             # Entry point
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── docker-compose.yml           # Docker orchestration
├── .env.example                 # Example environment variables
├── .gitignore                   # Git ignore rules
├── README.md                    # This file
├── SETUP_GUIDE.md               # Setup instructions
└── DEPLOYMENT_GUIDE.md          # Deployment guide
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /auth/signup              - Register new user
POST   /auth/login               - Login user
POST   /auth/refresh             - Refresh token
GET    /auth/me                  - Get current user
POST   /auth/logout              - Logout
```

### Files
```
POST   /upload                   - Upload files
GET    /files                    - List user files
GET    /files/{id}               - Get file details
DELETE /files/{id}               - Delete file
GET    /media/{id}               - Get media metadata
GET    /media/{id}/file          - Stream media
```

### Chat & Analysis
```
POST   /chat                     - Send chat message
GET    /chat/history             - Get chat history
GET    /summaries/{file_id}      - Get file summary
GET    /transcripts/{file_id}    - Get transcript
GET    /timestamps/{file_id}     - Get timestamps
```

**Full API Docs**: Available at `http://localhost:8000/docs` (Swagger UI)

---

## ⚙️ Configuration

Edit `.env` to customize:

```env
# Server
DEBUG=true
ENVIRONMENT=development
API_PORT=8000

# Database
MONGODB_URL=mongodb://127.0.0.1:27017
DATABASE_NAME=ai_qa_platform

# Security
SECRET_KEY=your-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=30

# AI APIs (Optional)
OPENAI_API_KEY=your-key
GROQ_API_KEY=your-key
CLOUDINARY_CLOUD_NAME=your-cloud
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret

# File Storage
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=524288000
ALLOWED_UPLOAD_EXTENSIONS=pdf,mp3,wav,mp4,mov,webm,m4a

# Vector Store
VECTOR_DB_PATH=./vectors
CHUNK_SIZE=1000
CHUNK_OVERLAP=200
```

---

## 🚀 Running with Docker

### Using Docker Compose (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Services start automatically:
- MongoDB: `localhost:27017`
- API: `localhost:8000`
- Frontend: Serve separately or build

---

## 🔑 Enabling AI Features

### OpenAI (GPT-4, Whisper)
1. Get API key: https://platform.openai.com/api-keys
2. Add to `.env`:
   ```env
   OPENAI_API_KEY=sk-...
   OPENAI_CHAT_MODEL=gpt-4o-mini
   ```

### Groq (Fast LLM Inference)
1. Sign up: https://console.groq.com/
2. Get API key
3. Add to `.env`:
   ```env
   GROQ_API_KEY=your-key
   ```

### Cloudinary (File Storage)
1. Sign up: https://cloudinary.com/
2. Get cloud name and API credentials
3. Add to `.env`:
   ```env
   CLOUDINARY_CLOUD_NAME=your-cloud
   CLOUDINARY_API_KEY=your-key
   CLOUDINARY_API_SECRET=your-secret
   ```

---

## 🧪 Testing

```bash
# Backend tests (when available)
cd backend
pytest

# Frontend tests (when configured)
cd frontend
npm test
```

---

## 📊 Performance

- **File Upload**: Supports up to 500MB files
- **Chat Response**: ~2-5 seconds (depends on AI provider)
- **Transcription**: Real-time using Whisper AI
- **Vector Search**: <100ms for 1M embeddings (FAISS)
- **Database**: MongoDB with proper indexing

---

## 🔒 Security

- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ CORS configuration
- ✅ Input validation
- ✅ Environment-based secrets
- ✅ Secure file handling
- ✅ HTTPS ready

---

## 🌐 Deployment

### Quick Deploy Options

1. **Docker** (All-in-one)
   ```bash
   docker-compose up -d
   ```

2. **Heroku** (PaaS)
   ```bash
   heroku create your-app
   git push heroku main
   ```

3. **AWS** (EC2, ECS, Lambda)
   See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

4. **DigitalOcean** (App Platform)
   Connect GitHub repo and deploy

5. **Cloud Run** (Google Cloud)
   ```bash
   gcloud run deploy ai-qa-app --source .
   ```

Detailed deployment instructions: **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**

---

## 📝 API Examples

### Upload a File
```bash
curl -X POST http://localhost:8000/upload \
  -H "Authorization: Bearer TOKEN" \
  -F "files=@document.pdf"
```

### Send Chat Message
```bash
curl -X POST http://localhost:8000/chat \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "What is this document about?", "file_ids": ["FILE_ID"]}'
```

### Get Chat History
```bash
curl -X GET http://localhost:8000/chat/history?file_id=FILE_ID \
  -H "Authorization: Bearer TOKEN"
```

---

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check Python version
python --version  # Should be 3.10+

# Verify virtual environment
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt --upgrade
```

### MongoDB Connection Error
```bash
# Start MongoDB with Docker
docker-compose up -d mongodb

# Check connection
mongo mongodb://127.0.0.1:27017
```

### CORS Errors
```env
# Update .env
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### API Calls Failing
1. Check backend is running: `curl http://localhost:8000`
2. Verify CORS is configured
3. Check authentication token
4. Review logs: `docker-compose logs backend`

---

## 📚 Learning Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙋 Support

Need help?

- 📖 Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for setup issues
- 🚀 See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for deployment
- 🐛 Open a [GitHub Issue](https://github.com/jegan-S-BSCIT/ai-powered-qa-web-app/issues)
- 💬 Start a [Discussion](https://github.com/jegan-S-BSCIT/ai-powered-qa-web-app/discussions)

---

## 🙏 Acknowledgments

- OpenAI for GPT and Whisper models
- Groq for fast LLM inference
- MongoDB for the database
- FastAPI for the amazing backend framework
- React for the powerful frontend library
- Tailwind CSS for beautiful styling
- FAISS for vector search
- All open-source contributors

---

## 📈 Roadmap

- [ ] Mobile app (React Native)
- [ ] Real-time collaboration
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Voice input for chat
- [ ] Advanced search filters
- [ ] Integration with more AI providers
- [ ] Bulk file processing
- [ ] Email integration
- [ ] API rate limiting

---

**Made with ❤️ by the AI Team**

⭐ If you find this helpful, please give it a star!

Repository: https://github.com/jegan-S-BSCIT/ai-powered-qa-web-app
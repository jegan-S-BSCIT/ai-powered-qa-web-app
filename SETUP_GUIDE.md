# AI-Powered Document & Multimedia Q&A - Setup Guide

## Prerequisites

Before starting, ensure you have:
- **Python 3.10+** ([Download](https://www.python.org/))
- **Node.js 18+** ([Download](https://nodejs.org/))
- **MongoDB** ([Download](https://www.mongodb.com/try/download/community) or use Docker)
- **Git** ([Download](https://git-scm.com/))
- **API Keys** (Optional):
  - OpenAI API Key ([Get here](https://platform.openai.com/api-keys))
  - Groq API Key ([Get here](https://console.groq.com/))
  - Cloudinary Account ([Sign up](https://cloudinary.com/))

---

## Step 1: Clone the Repository

```bash
git clone https://github.com/jegan-S-BSCIT/ai-powered-qa-web-app.git
cd ai-powered-qa-web-app
```

---

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory

```bash
cd backend
```

### 2.2 Create Python Virtual Environment

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 2.3 Install Dependencies

```bash
pip install -r requirements.txt
```

### 2.4 Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp ../.env.example .env
```

Edit `.env` and add your configuration:

```env
# Server Configuration
DEBUG=true
ENVIRONMENT=development
API_HOST=0.0.0.0
API_PORT=8000

# Database
MONGODB_URL=mongodb://127.0.0.1:27017
DATABASE_NAME=ai_qa_platform

# JWT
SECRET_KEY=your-secret-key-here

# API Keys (Optional - for AI features)
OPENAI_API_KEY=your-openai-api-key
GROQ_API_KEY=your-groq-api-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 2.5 Start MongoDB

**Using Docker (Recommended):**
```bash
cd ..
docker-compose up -d
cd backend
```

**Or run MongoDB locally:**
```bash
mongod
```

### 2.6 Run Backend Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

---

## Step 3: Frontend Setup

### 3.1 Open New Terminal and Navigate to Frontend

```bash
cd frontend
```

### 3.2 Install Dependencies

```bash
npm install
```

### 3.3 Create Frontend Environment File (Optional)

```bash
# Create .env.local (optional)
echo "VITE_API_URL=http://localhost:8000" > .env.local
```

### 3.4 Start Frontend Development Server

```bash
npm run dev
```

You should see:
```
Vite v5.0.0 ready in 100 ms

➜  Local:   http://localhost:5173/
```

---

## Step 4: Access the Application

1. **Frontend**: Open `http://localhost:5173` in your browser
2. **Backend API**: `http://localhost:8000`
3. **API Documentation**: `http://localhost:8000/docs` (Swagger UI)
4. **API ReDoc**: `http://localhost:8000/redoc`

---

## Step 5: First Time Setup

### Upload a Test File

1. Click "Upload" in the navigation
2. Select a PDF, audio, or video file
3. Click "Upload Files"

### Try the Chat

1. Go to "Chat" section
2. Ask a question about your uploaded file
3. Get AI-powered responses

---

## Troubleshooting

### Backend Issues

**Problem: "Module not found" errors**
```bash
# Ensure virtual environment is activated
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt
```

**Problem: MongoDB connection error**
```bash
# Check if MongoDB is running
# If using Docker:
docker-compose up -d

# Verify connection
# Update MONGODB_URL in .env if needed
```

**Problem: CORS errors**
- Ensure backend is running on `http://localhost:8000`
- Check that CORS_ORIGINS in .env includes `http://localhost:5173`

### Frontend Issues

**Problem: API calls failing**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

**Problem: Port 5173 already in use**
```bash
# Kill the process or use a different port
npm run dev -- --port 3000
```

---

## Enabling AI Features

### OpenAI Integration

1. Get API key from [OpenAI](https://platform.openai.com/api-keys)
2. Add to `.env`:
   ```env
   OPENAI_API_KEY=sk-...
   OPENAI_CHAT_MODEL=gpt-4o-mini
   ```

### Groq Integration

1. Sign up at [Groq](https://console.groq.com/)
2. Get API key
3. Add to `.env`:
   ```env
   GROQ_API_KEY=your-key
   ```

### Cloudinary (File Storage)

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get credentials from dashboard
3. Add to `.env`:
   ```env
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

---

## Building for Production

### Build Frontend

```bash
cd frontend
npm run build
```

Optimized files will be in `frontend/dist/`

---

## Next Steps

1. Read the main [README.md](README.md) for full documentation
2. Explore the API at `http://localhost:8000/docs`
3. Configure API keys for full AI features
4. Deploy to production using Docker (see DEPLOYMENT_GUIDE.md)

---

## Support

For issues or questions:
- Check GitHub Issues: [Project Issues](https://github.com/jegan-S-BSCIT/ai-powered-qa-web-app/issues)
- Create a new issue with:
  - Steps to reproduce
  - Error messages
  - System information (OS, Python/Node versions)

---

**Happy coding! 🚀**
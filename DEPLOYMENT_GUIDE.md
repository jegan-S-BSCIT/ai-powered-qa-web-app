# AI-Powered Document & Multimedia Q&A - Deployment Guide

## Docker Deployment (Recommended)

### Quick Start with Docker Compose

```bash
# Clone the repository
git clone https://github.com/jegan-S-BSCIT/ai-powered-qa-web-app.git
cd ai-powered-qa-web-app

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# nano .env  # or use your favorite editor

# Start all services
docker-compose up -d
```

Access:
- **Frontend**: `http://localhost:3000`
- **API**: `http://localhost:8000`
- **MongoDB**: `localhost:27017`

---

## Production Deployment

### Option 1: Heroku Deployment

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set OPENAI_API_KEY=your-key
heroku config:set GROQ_API_KEY=your-key
heroku config:set SECRET_KEY=your-production-secret
heroku config:set DATABASE_NAME=ai_qa_platform

# Deploy
git push heroku main
```

### Option 2: AWS Deployment

**Using AWS ECR and ECS:**

```bash
# Build Docker image
docker build -t ai-qa-app:latest .

# Tag for ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

docker tag ai-qa-app:latest YOUR_AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/ai-qa-app:latest

# Push to ECR
docker push YOUR_AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/ai-qa-app:latest
```

### Option 3: DigitalOcean App Platform

1. Connect GitHub repository
2. Set build command: `pip install -r requirements.txt`
3. Set run command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
4. Set environment variables via dashboard
5. Deploy

---

## Environment Variables for Production

```env
# Server
DEBUG=false
ENVIRONMENT=production
API_HOST=0.0.0.0
API_PORT=8000

# Database (use managed service)
MONGODB_URL=mongodb+srv://user:password@cluster.mongodb.net/ai_qa_platform
DATABASE_NAME=ai_qa_platform

# Security
SECRET_KEY=your-strong-random-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# API Keys
OPENAI_API_KEY=your-production-key
GROQ_API_KEY=your-production-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret

# File Storage
UPLOAD_DIR=/var/uploads
VECTOR_DB_PATH=/var/vectors
```

---

## Monitoring & Logging

### Docker Logs

```bash
# View MongoDB logs
docker logs aiqa-mongodb

# View application logs
docker-compose logs -f
```

### Performance Optimization

1. **Enable caching**: Use Redis for session management
2. **CDN**: Serve frontend assets via CloudFront/CloudFlare
3. **Database indexing**: Add indexes to frequently queried fields
4. **API rate limiting**: Implement rate limiting for API endpoints

---

## Scaling

### Horizontal Scaling

```yaml
# docker-compose.yml with multiple replicas
services:
  app:
    build: .
    deploy:
      replicas: 3
    # ... other config
```

### Database Scaling

- Use **MongoDB Atlas** for managed database
- Enable sharding for large datasets
- Set up read replicas for high availability

---

## SSL/HTTPS Setup

Using Let's Encrypt:

```bash
# Using certbot with Docker
docker run -it --rm -p 80:80 -p 443:443 \
  -v /etc/letsencrypt:/etc/letsencrypt \
  certbot/certbot certonly -d yourdomain.com
```

---

## Database Backups

### MongoDB Backup

```bash
# Backup
mongodump --uri="mongodb://localhost:27017" --out=/backup

# Restore
mongorestore --uri="mongodb://localhost:27017" /backup
```

---

## Security Checklist

- [ ] Change default SECRET_KEY
- [ ] Enable HTTPS/SSL
- [ ] Set DEBUG=false
- [ ] Configure CORS properly
- [ ] Use strong database passwords
- [ ] Enable MongoDB authentication
- [ ] Set up firewall rules
- [ ] Regular security audits
- [ ] Keep dependencies updated
- [ ] Implement rate limiting

---

## Support

For deployment issues, check:
- [Docker Documentation](https://docs.docker.com/)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
- GitHub Issues

---

**Your application is now ready for production! 🚀**
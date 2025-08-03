# Safe Haven - Safety Web Application

A comprehensive safety web application with multiple integrated services including emergency alerts, danger zone detection, personal information management, and AI-powered chatbot assistance.

## Project Structure

This repository contains multiple services:

1. **Frontend**: React application with safety features
2. **Backend**: Node.js/Express server with MongoDB integration
3. **Chatbot Service**: Python FastAPI service using Ollama for conversational AI
4. **Emotion Service**: Python Flask service for emotion detection

## Services Overview

### Frontend (safehaven-frontend)
- React application with responsive UI
- Features include SOS button, emergency contacts, personal information management
- Safety steps slider and danger zone alerts
- Inactivity timer for safety monitoring

### Backend (safehaven-backend)
- Node.js/Express server
- MongoDB integration for data persistence
- RESTful APIs for emergency services, danger zones, personal info, and chatbot
- Twilio integration for SMS notifications

### Chatbot Service (chatbot-service)
- Python FastAPI service
- Uses Ollama with LangChain for conversational AI
- Provides helpful and polite responses to user queries

### Emotion Service (emotion-service)
- Python Flask service
- Uses transformer models for emotion detection
- Analyzes text to determine emotional state

## Setup Instructions

### Prerequisites
- Node.js and npm
- Python 3.8+
- MongoDB
- Ollama (for chatbot service)

### Installation

1. **Frontend**:
   ```bash
   cd safehaven-frontend
   npm install
   ```

2. **Backend**:
   ```bash
   cd safehaven-backend
   npm install
   ```

3. **Chatbot Service**:
   ```bash
   cd chatbot-service
   pip install -r requirements.txt
   ```

4. **Emotion Service**:
   ```bash
   cd emotion-service
   pip install -r requirements.txt
   ```

## Running the Application

1. Start MongoDB service
2. Start backend server:
   ```bash
   cd safehaven-backend
   npm start
   ```
3. Start frontend:
   ```bash
   cd safehaven-frontend
   npm start
   ```
4. Start chatbot service:
   ```bash
   cd chatbot-service
   python app.py
   ```
5. Start emotion service:
   ```bash
   cd emotion-service
   python app.py
   ```

## Contributing

Contributions are welcome! Please fork the repository and create a pull request with your changes.

## License

This project is licensed under the MIT License.

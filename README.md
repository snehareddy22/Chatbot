# 🤖 AI Air Quality Chatbot

This project is a simple **AI-powered chatbot** developed as part of the  
**Infosys Springboard Internship**.

The chatbot allows users to ask questions related to **Air Quality Index (AQI)**,
air pollution, and health effects, and receive AI-generated responses in multiple languages.

---

## 🚀 Features

- AI-powered chatbot using **OpenAI**
- Built with **FastAPI** backend
- Simple **HTML + JavaScript** frontend
- **Multilingual support**:
  - English
  - Telugu
  - Hindi
  - Tamil
  - Kannada
  - Malayalam
- Single-page application running on **one localhost URL**

---

## 🛠️ Tech Stack

**Backend**
- Python
- FastAPI

**Frontend**
- HTML
- CSS
- JavaScript

**AI Model**
- OpenAI (GPT-based)

**Server**
- Uvicorn

---

## 📁 Project Structure

assignments/
└── chatbot/
├── main.py
├── index.html
└── chatbot.js

---

## ⚙️ How It Works

1. User enters a question related to air quality.
2. Frontend sends the message and selected language to the backend.
3. Backend forwards the query to OpenAI with a system prompt.
4. OpenAI generates a response.
5. The response is displayed on the chatbot interface.

---

## ▶️ How to Run the Project

### 1️⃣ Install required packages
```bash
pip install fastapi uvicorn openai
2️⃣ Set OpenAI API Key (Windows)
bash
Copy code
setx OPENAI_API_KEY "your_openai_api_key_here"
⚠️ Restart the terminal after setting the API key.

3️⃣ Run the FastAPI server
bash
Copy code
python -m uvicorn main:app --reload
4️⃣ Open the application
Open the browser and visit:

cpp
Copy code
http://127.0.0.1:8000
💬 Example Questions
What is AQI?

Is AQI 150 harmful?

What precautions should I take for bad air quality?

Explain air pollution in simple terms.

🔒 Security Note
OpenAI API key is not hardcoded

API key is loaded using environment variables

Sensitive files like .env and venv are excluded from GitHub

👩‍💻 Author
Sneha Reddy
Infosys Springboard Internship
AI & Full Stack Development

🌱 Learning Outcomes
API integration using FastAPI

Frontend–backend communication

Handling environment variables securely

Debugging CORS and deployment issues

Using Git and GitHub for version control

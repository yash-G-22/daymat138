<p align="center">
  <img src="./daymate.png" alt="DayMate Banner" />
</p>

# 🌤️ DayMate — Your Smart AI Day Planner  

## 📌 Overview  
DayMate is a bilingual (English and Japanese), voice-enabled AI chatbot that provides real-time weather information along with personalized AI suggestions. It helps users plan their day with simple and meaningful advice based on current weather conditions.  
Users can interact using voice or text, and DayMate responds with outfit tips, health suggestions, skincare advice, activity recommendations.

---

## 🛠 Features  

### 🌦️ Weather Integration  
- Real-time weather information using the OpenWeatherMap API  
- Supports current location (GPS)  
- Manual location input option  

### 🎤 Voice Input (English & Japanese)  
- Voice-to-text using the Web Speech API  
- Smooth listening animation  
- Accurate transcription for both languages  

### 🤖 AI-Powered Suggestions  
DayMate generates:  
- Weather summary  
- Outfit and activity suggestions  
- Health and skincare advice   
- Based on Gemini Flash model responses  

### 💬 Chat System  
- Chat history stored locally  
- New Chat / Clear Chat / Clear History
- Language toggle (English ↔ Japanese)  

### 🎨 User Interface  
- Clean, modern, light theme  
- AI output displayed as a structured report card  
- Fully responsive design  

---

## 🏗 System Architecture  

### Workflow  
1. User enters input (voice or text)  
2. Location is selected or detected  
3. Weather data is fetched from OpenWeatherMap
4. Backend composes a prompt and sends it to Gemini Flash
5. AI generates structured suggestions  
6. Frontend displays output in a clean card layout  

### High-Level Architecture  
```text
User Input (Voice / Text)
           ↓
Location Detection (GPS / Manual)
           ↓
Weather Fetch (OpenWeatherMap API)
           ↓
Next.js API Route (AI Logic with Gemini)
           ↓
Structured Suggestions (Summary, Tips)
           ↓
React UI (Next.js + Tailwind)
```

---

## 🧰 Technologies Used
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/TailwindCSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  <img src="https://img.shields.io/badge/Gemini%20AI-4285F4?style=for-the-badge&logo=google&logoColor=white" />
  <img src="https://img.shields.io/badge/OpenWeatherMap-FCD34D?style=for-the-badge&logo=openweather&logoColor=black" />
</p>

### Framework & Language

- Next.js (App Router)
- React
- TypeScript (.tsx)

### Styling

- Tailwind CSS

### APIs & Logic

- OpenWeatherMap API — for weather data
- Gemini Flash API — for AI text generation
- Web Speech API — for browser-based speech recognition

---

## 📦 Installation
### 1️⃣ Clone the Repository
```
git clone https://github.com/your-username/daymate.git
cd daymate
```

### 2️⃣ Install Dependencies
```
npm install
# or
yarn install
# or
pnpm install
```

### 3️⃣ Environment Variables

Create a .env.local file in the project root:
```
GEMINI_API_KEY=your_geminiflash_api_key_here
OPENWEATHERMAP_API_KEY=your_openweathermap_api_key_here
```

Next.js automatically loads variables from .env.local.

### 4️⃣ Run the Development Server
```
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open your browser and go to:
http://localhost:3000

---
## 🌐 API Endpoints
### GET /api/weather
Fetches weather data.
```
/api/weather?lat=23.1&lon=79.9&name=Tokyo
```

### POST /api/generate
Generates AI suggestions.
```
{
  "userMessage": "What should I wear today?",
  "lang": "en",
  "location": { "name": "Tokyo", "lat": 35.6, "lon": 139.7 },
  "weather": { ... }
}
```

---

## 🚀 Deployment

This project is deployed on Vercel.

### 🔗 Live Demo:
https://daymat138.vercel.app

---

## 🖼️ Project Screenshots
### HomePage
#### English
<img width="1919" height="871" alt="image" src="https://github.com/user-attachments/assets/cbd75df7-9ebb-4b1a-92be-230ad82ca6c7" />

#### Japanese
<img width="1918" height="872" alt="image" src="https://github.com/user-attachments/assets/c756f855-207f-4f64-bf46-4dc8318da949" />

### Weather Data Showing 
<img width="1919" height="748" alt="image" src="https://github.com/user-attachments/assets/016e0cdb-d2b4-4267-9937-34886c28b711" />

### Various AI Based recommendations options available 
<img width="1919" height="493" alt="image" src="https://github.com/user-attachments/assets/ef645646-f5b5-47ea-b3f1-708ffd634def" />

### Recommendations genearted Outputs based on weather data
<img width="1919" height="868" alt="image" src="https://github.com/user-attachments/assets/8191feaf-62e7-461e-a488-3b3f6408db40" />
<img width="1919" height="864" alt="image" src="https://github.com/user-attachments/assets/2fbb5409-5c5f-48a0-a204-eb2f9afe6554" />

---

## 🎬 Demo Video
[Click here to watch the full demo]([./public/demo-video.mp4](https://drive.google.com/file/d/1XCS545KbehL91cqPH0KZ6JxE4MujyIls/view?usp=drive_link))


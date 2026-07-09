# 🌤️ Neon ℃ast 🌡️

A modern full-stack weather application built with **FastAPI** and **Vanilla JavaScript** that delivers real-time weather information, Air Quality Index (AQI), and location-based forecasts through a clean, responsive interface.

The project was built to strengthen backend development skills by moving API communication from the client to a secure FastAPI server. It demonstrates practical concepts such as server-side caching, rate limiting, environment variable management, REST API design, geolocation, and full-stack deployment using **Render** and **Vercel**.

Whether searching by city or using your current location, Neon ℃ast provides fast, reliable weather updates while keeping API keys secure and optimizing external API requests.

Live: https://neon-cast.vercel.app

---

## ✨ Features

- 🌍 Search weather by city
- 📍 Use your current location
- 🌡️ Real-time weather information
- 🍃 Air Quality Index (AQI)
- 🎨 Dynamic weather effects
- ⚡ FastAPI backend
- 🔒 API key secured on the backend
- 🚀 Server-side caching (10-minute TTL)
- 🛡️ Rate limiting
- ⏳ Loading spinner while fetching data

---

## 🛠️ Tech Stack

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

### Backend

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![CacheTools](https://img.shields.io/badge/CacheTools-FF9800?style=for-the-badge)
![SlowAPI](https://img.shields.io/badge/SlowAPI-DC3545?style=for-the-badge)

### APIs

![OpenWeather](https://img.shields.io/badge/OpenWeather-EB6E4B?style=for-the-badge&logo=openweathermap&logoColor=white)

### Deployment

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

---

## 📸 Preview

<table align="center">
<tr>
<td colspan="2" align="center">
<img src="https://github.com/user-attachments/assets/20e7a54d-73cf-4b87-a1d5-7fc9940fcb78" width="400">
</td>
</tr>
  
<tr>
<td align="center">
<img src="https://github.com/user-attachments/assets/0ad70181-4bb5-4ca1-aef5-0013bcc924b0" width="250">
</td>
<td align="center">
<img src="https://github.com/user-attachments/assets/16b4304c-b724-4d96-b0cd-e135dff33249" width="250">
</td>
</tr>

<tr>
<td align="center">
<img src="https://github.com/user-attachments/assets/0cae1413-7648-46dc-9c20-c64082867477" width="290">
</td>
<td align="center">
<img src="https://github.com/user-attachments/assets/d0344632-e9a9-4fa4-92d3-1782dc30114c" width="250">
</td>
</tr>

</table>

---

## 🚀 Live Demo

🌐 **Frontend:** https://neon-cast.vercel.app

⚙️ **Backend API:** https://neon-ast.onrender.com

---

## 📁 Project Structure

```text
Neon-Cast/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes.py
│   │   ├── services.py
│   │   ├── config.py
│   │   └── limiter.py
│   ├── .gitignore
│   └── requirements.txt
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
│
└── README.md
```

---

## ⚙️ Run Locally

### Clone the repository

```bash
git clone https://github.com/shodhan-git/Neon-Cast.git
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env`

```env
OPENWEATHER_API_KEY=YOUR_API_KEY
```

Run

```bash
uvicorn app.main:app --reload
```

### Frontend

Open `frontend/index.html`

or

Run with Live Server.

---

## 📌 Note

The backend is hosted on **Render's Free Tier**.

If the API has been inactive for a while, the first request may take **30–60 seconds** while the server wakes up.

---

## 👨‍💻 Author

**Shodhan**

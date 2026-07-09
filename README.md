# 🌤️ Neon ℃ast 🌡️

A modern weather application built with **FastAPI** and **Vanilla JavaScript** featuring real-time weather, Air Quality Index (AQI), geolocation support, server-side caching, and rate limiting.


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

- HTML5
- CSS3
- JavaScript (ES6)

### Backend

- FastAPI
- Python
- CacheTools
- SlowAPI

### APIs

- OpenWeather API

### Deployment

- Frontend → Vercel
- Backend → Render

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

```
Neon-Cast/
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── backend/
│   ├── app/
│   ├── requirements.txt
│   └── main.py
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

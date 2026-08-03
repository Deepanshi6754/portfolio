# 🚀 Deepanshi — MERN Stack Developer Portfolio

A modern, fully responsive personal portfolio website built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). It showcases my skills, projects, experience, certifications, achievements, and services — with a clean glassmorphism UI, smooth animations, and a working contact form.

![Stack](https://img.shields.io/badge/MERN-Stack-blue) ![React](https://img.shields.io/badge/React-19-61dafb) ![Node](https://img.shields.io/badge/Node.js-Express-green) ![Vite](https://img.shields.io/badge/Vite-8-purple)

---

## ✨ Features

- 🎨 **Glassmorphism UI** with dark/light theme toggle
- ⚡ **Particles background** & smooth scroll-reveal animations
- ⌨️ **Typewriter effect** animated hero titles
- 📊 **Interactive skills** with animated progress bars & category tabs
- 💼 **Projects showcase** with GitHub & Live Demo links
- 🏆 **Experience, Certifications, Achievements & Services** sections
- 📬 **Working contact form** (saves messages to MongoDB via backend API)
- 📄 **Downloadable ATS-optimized resume** (single-page A4)
- 🔐 **Secure JWT-based admin** for managing portfolio content
- 📱 **Fully responsive** across desktop, tablet, and mobile

---

## 🧱 Tech Stack

| Layer      | Technologies                                                              |
| ---------- | ------------------------------------------------------------------------- |
| **Frontend** | React 19, Vite, JavaScript, CSS3, Lucide Icons, Framer Motion-style animations |
| **Backend**  | Node.js, Express.js, JWT, bcryptjs, CORS                                   |
| **Database** | MongoDB, Mongoose                                                          |
| **Tools**    | Git, GitHub, Postman, VS Code, Vercel, Render                              |

---

## 📁 Project Structure

```
portfolio/
├── backend/                  # Express + MongoDB API
│   ├── config/db.js          # Database connection
│   ├── middleware/auth.js    # JWT auth middleware
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API & auth routes
│   ├── scripts/seed.js       # Seed sample data
│   └── server.js             # Entry point
├── frontend/                 # React + Vite app
│   ├── public/
│   │   ├── resume.html       # ATS-optimized resume (print → PDF)
│   │   └── icons.svg
│   └── src/
│       ├── assets/           # Images
│       ├── components/       # React components (Hero, About, Skills, ...)
│       ├── App.jsx           # Main app & fallback data
│       ├── index.css         # Global styles
│       └── main.jsx          # Entry point
├── package.json              # Root scripts (concurrently)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+) and **npm**
- **MongoDB** (local or Atlas)

### 1. Clone & Install

```bash
git clone https://github.com/Deepanshi6754/portfolio.git
cd portfolio
```

Install all dependencies (backend + frontend):

```bash
npm run install-all
```

### 2. Configure Environment

Create a `.env` file in the `backend/` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/portfolio
JWT_SECRET=your_secret_key
```

### 3. Seed the Database (optional)

```bash
npm run seed
```

### 4. Run the Full App (Backend + Frontend)

```bash
npm run dev
```

This starts both servers concurrently:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

You can also run them separately:

```bash
npm run server   # backend only
npm run client   # frontend only
```

---

## 🖥️ Available Scripts

| Command              | Description                                  |
| -------------------- | -------------------------------------------- |
| `npm run install-all` | Installs backend & frontend dependencies     |
| `npm run dev`         | Runs backend + frontend together (concurrently) |
| `npm run server`      | Runs backend dev server (nodemon)            |
| `npm run client`      | Runs frontend dev server (Vite)              |
| `npm run seed`        | Seeds the database with sample data          |
| `npm run build`       | Builds the frontend for production (in `frontend/`) |

---

## 📄 Resume

The portfolio includes a downloadable, **ATS-optimized single-page A4 resume** at `frontend/public/resume.html`. Open it in a browser and use the **"Print / Download PDF"** button to export it as a PDF.

Access it from the Hero section's **"Download CV"** button.

---

## 🔌 API Endpoints

| Method | Endpoint                | Description                          |
| ------ | ----------------------- | ------------------------------------ |
| GET    | `/api/skills`           | Get all skills                       |
| GET    | `/api/projects`         | Get all projects                     |
| GET    | `/api/certifications`   | Get all certifications               |
| GET    | `/api/experiences`      | Get all experiences                  |
| GET    | `/api/achievements`     | Get all achievements                 |
| GET    | `/api/services`         | Get all services                     |
| POST   | `/api/contact`          | Submit a contact message             |
| POST   | `/api/auth/login`       | Admin login (JWT)                    |

---

## 📬 Contact

- **Email:** [deepanshikalkhanday@gmail.com](mailto:deepanshikalkhanday@gmail.com)
- **Phone:** +91 7017874148
- **Location:** Shamli, Uttar Pradesh, India
- **GitHub:** [github.com/Deepanshi6754](https://github.com/Deepanshi6754)
- **LinkedIn:** [linkedin.com/in/deepanshichouhan](https://www.linkedin.com/in/deepanshichouhan)

---

## 📄 License

This project is for personal portfolio use. Feel free to explore, learn, and adapt it for your own portfolio.

---

**Made with ❤️ by Deepanshi**

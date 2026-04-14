# 📒 Markdown Notes App

🔗 **Live Demo:** https://markdown-notes-app-beryl.vercel.app/

---

## 🚀 Project Overview

This is a **full-stack Markdown Notes Application** that allows users to create, edit, delete, and preview notes in real-time using Markdown syntax.

The application is built with a focus on **clean architecture, RESTful API design, and performance optimization** using debounced auto-save.

---

## ✨ Features

### 📝 Notes Management

* Create new notes
* Edit existing notes
* Delete notes
* View all notes

---

### ✍️ Markdown Editor

Supports:

* Headings (`#`, `##`, `###`)
* Bold & Italic (`**bold**`, `*italic*`)
* Ordered & Unordered Lists
* Inline Code & Code Blocks
* Hyperlinks `[text](url)`

---

### 👀 Live Preview

* Split-screen layout
* Left → Markdown editor
* Right → Rendered preview
* Updates instantly as user types

---

### 💾 Save Functionality

* Notes stored in MySQL database
* Manual Save button
* ⭐ Debounced auto-save (performance optimization)

---

## 📸 Screenshots

### 📝 Editor & Preview

<img width="959" height="470" alt="image" src="https://github.com/user-attachments/assets/e393dba2-1fc3-4401-873b-92df620c36ca" />


---

### 📋 Notes List

<img width="227" height="173" alt="image" src="https://github.com/user-attachments/assets/aa8311d6-eb65-4d80-bac2-9bd240655aa5" />

---

## 🎥 Demo Video

👉 Add your demo video link here:
[https://your-demo-video-link](https://drive.google.com/file/d/1cPj7IyJRH0Gw-XJSRNuvmGATKC-sFjKP/view?usp=drive_link)

---

## 🧠 Tech Stack

### Frontend

* React.js
* Axios
* React Markdown

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 📁 Project Structure

```id="r2ek5r"
markdown-notes-app/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Editor.jsx
│   │   │   ├── Preview.jsx
│   │   │   ├── NotesList.jsx
│   │   │   └── NoteItem.jsx
│   │   │
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── hooks/
│   │   │   └── useDebounce.js
│   │   │
│   │   ├── styles/
│   │   │   └── main.css
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   └── notesController.js
│   │
│   ├── routes/
│   │   └── notesRoutes.js
│   │
│   ├── models/
│   │   └── noteModel.js
│   │
│   ├── db/
│   │   └── db.js
│   │
│   ├── app.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```id="f45imj"
git clone https://github.com/your-username/markdown-notes-app.git
cd markdown-notes-app
```

---

## 📦 Install Dependencies

### Frontend

```id="b65pws"
cd client
npm install
```

### Backend

```id="x0e4j8"
cd server
npm install
```

---

## 🔐 Environment Variables

### 📁 client/.env

```id="5h60x2"
VITE_API_URL=http://localhost:5000/api
```

---

### 📁 server/.env

```id="8fqedg"
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=notes_app
```

---

## 🗄️ Database Setup

Run in MySQL:

```id="k5g9fg"
CREATE DATABASE notes_app;

USE notes_app;

CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## ▶️ Run Locally

### Start Backend

```id="scdkr1"
cd server
npm run dev
```

---

### Start Frontend

```id="ge0djs"
cd client
npm run dev
```

---

### Open Browser

```id="fnfwt6"
http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| GET    | /api/notes     | Get all notes |
| POST   | /api/notes     | Create note   |
| PUT    | /api/notes/:id | Update note   |
| DELETE | /api/notes/:id | Delete note   |

---

## ⚡ Performance Optimization

* Debounced auto-save
* Reduced API calls
* Improved user experience

---

## 🎯 Key Highlights

* Clean and modular code structure
* RESTful API design
* Real-time markdown rendering
* Separation of frontend and backend
* Scalable architecture

---

## 🚀 Possible Improvements

* Add search functionality
* Add pagination
* Implement authentication (JWT)
* Add dark mode
* Improve responsive design

---

## 🧠 Learnings

* Built a full-stack application
* Implemented CRUD operations
* Worked with MySQL database
* Designed REST APIs
* Optimized performance using debouncing

---

## 👨‍💻 Author

Developed as part of an SDE Fresher Assignment to demonstrate engineering fundamentals.

---

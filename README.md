# Auth UI with Dark/Light Mode 🌙☀️

A responsive authentication interface built with **React + Vite + Tailwind CSS**.  
Includes **Register & Login pages**, dark/light theme toggle, and simple local storage–based user management.

---

## 🚀 Features
- 🔑 **User Authentication** (Register & Login using LocalStorage)
- 🎨 **Dark / Light Mode** toggle with theme persistence
- 📱 **Responsive UI** (mobile-first, works on all devices)
- 🔄 **Redirects after actions** (Register → Login, Login → Dashboard)
- ⚡ Built with **Vite** for fast development
- 🎉 Styled with **Tailwind CSS** for clean, modern design

---

## 📂 Project Structure

popx-react-ui/
├── public/ # Static assets
├── src/
│ ├── components/ # Reusable components (Navbar, ThemeToggle, etc.)
│ ├── pages/ # Pages (Login, Register, Dashboard)
│ ├── App.jsx # App routes
│ ├── main.jsx # Entry point
│ └── index.css # Tailwind + global styles
├── .gitignore
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md


---

## 🛠️ Tech Stack
- **React** (with React Router DOM)
- **Tailwind CSS** (utility-first styling)
- **Vite** (fast bundler)
- **LocalStorage** (for simple auth persistence)

---

## ⚙️ Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Vidit706/auth-ui.git
   cd popx-react-ui

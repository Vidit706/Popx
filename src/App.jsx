import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'
import ThemeToggle from './components/ThemeToggle.jsx'
import Welcome from './pages/Welcome.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { getSession } from './utils/auth.js'

function Shell({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-50">
      <header className="w-full sticky top-0">
        <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-extrabold tracking-tight text-xl">PopX</Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1 grid place-items-center px-4 py-8">
        {children}
      </main>
      <footer className="text-center text-xs text-gray-500 py-6">© {new Date().getFullYear()} PopX Demo</footer>
    </div>
  )
}

function Protected({ children }) {
  const session = getSession();
  const location = useLocation();
  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Shell><Welcome /></Shell>} />
      <Route path="/register" element={<Shell><Register /></Shell>} />
      <Route path="/login" element={<Shell><Login /></Shell>} />
      <Route path="/dashboard" element={<Protected><Shell><Dashboard /></Shell></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

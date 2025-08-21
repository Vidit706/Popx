import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession, logout } from '../utils/auth.js'

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getSession();

  useEffect(() => {
    if (!user) navigate('/login', { replace: true });
  }, [user, navigate]);

  const handleLogout = () => {
    alert('You have been logged out!');
    logout();
    navigate('/login', { replace: true });
  }

  if (!user) return null;

  return (
    <div className="card max-w-2xl w-full">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold">Account Settings</h2>
        <button onClick={handleLogout} className="text-red-600 hover:underline">Logout</button>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 grid place-items-center text-brand-600 text-xl font-bold">
          {user?.name?.[0] || user?.email?.[0]}
        </div>
        <div>
          <div className="font-semibold">{user?.name || 'User'}</div>
          <div className="text-gray-500 dark:text-gray-400 text-sm">{user?.email}</div>
        </div>
      </div>

      <hr className="my-4 border-gray-200 dark:border-gray-700" />

      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
      </p>
    </div>
  )
}

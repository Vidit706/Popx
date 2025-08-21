import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="card max-w-md w-full text-center">
      <h1 className="text-2xl font-extrabold">Welcome to PopX 👋</h1>
      <p className="text-gray-500 dark:text-gray-400 mt-2">Choose an option to continue</p>
      <div className="mt-6 space-y-3">
        <button className="btn-primary" onClick={() => navigate('/register')}>
          Create an Account
        </button>
        <button className="btn-muted" onClick={() => navigate('/login')}>
          Already Registered? Sign in
        </button>
      </div>
    </div>
  )
}

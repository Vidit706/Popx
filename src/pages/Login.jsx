import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { login } from '../utils/auth.js'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const location = useLocation();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const res = login(form);
    if (!res.ok) {
      alert('Invalid credentials!');
      return;
    }
    alert('Login successful!');
    const redirect = location.state?.from || '/dashboard';
    navigate(redirect, { replace: true });
  }

  return (
    <div className="card max-w-md w-full">
      <h1 className="text-2xl font-extrabold">Signin to your PopX account</h1>
      <p className="text-gray-500 dark:text-gray-400 mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input className="input" name="email" type="email" placeholder="Enter email address" required onChange={onChange} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input className="input" name="password" type="password" placeholder="Enter password" required onChange={onChange} />
        </div>
        <button type="submit" className="btn-primary">Login</button>
      </form>

      <p className="mt-4 text-center text-sm">
        Don’t have an account? <button type="button" className="link" onClick={() => navigate('/register')}>Register now</button>
      </p>
    </div>
  )
}

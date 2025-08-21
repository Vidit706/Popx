import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addUser } from '../utils/auth.js'

export default function Register() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', password: '', company: '', agency: 'Yes'
  });
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const res = addUser(form);
    if (!res.ok) {
      alert('User already exists! Please login.');
      navigate('/login');
      return;
    }
    alert('Account created successfully!');
    navigate('/login'); 
  }

  return (
    <div className="card max-w-lg w-full">
      <h1 className="text-2xl font-extrabold">Create your PopX account</h1>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name *</label>
          <input className="input" name="name" placeholder="Marry Doe" required onChange={onChange} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone number*</label>
          <input className="input" name="phone" type="tel" placeholder="9999999999" required onChange={onChange} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email address*</label>
          <input className="input" name="email" type="email" placeholder="marry@doe.com" required onChange={onChange} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password *</label>
          <input className="input" name="password" type="password" placeholder="••••••••" required onChange={onChange} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Company name</label>
          <input className="input" name="company" placeholder="Acme Inc" onChange={onChange} />
        </div>

        <div>
          <p className="block text-sm font-medium mb-2">Are you an Agency?*</p>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" name="agency" value="Yes" checked={form.agency === 'Yes'} onChange={onChange} />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="agency" value="No" checked={form.agency === 'No'} onChange={onChange} />
              No
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary">Create Account</button>
      </form>

      <p className="mt-4 text-center text-sm">
        Already have an account? <button type="button" className="link" onClick={() => navigate('/login')}>Login</button>
      </p>
    </div>
  )
}

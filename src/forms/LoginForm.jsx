import { form } from 'framer-motion/client';
import { useState } from 'react';

export default function LoginForm({ onLogin, onSwitch, showError }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-center text-gray-500 mb-8 text-sm px-4">
        Your pookies missed you!
      </p>

      <input
        type="email"
        placeholder="Email Address"
        name='email'
        id='email'
        autoComplete="email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        className="auth-input"
      />
      <input
        type="password"
        placeholder="Password"
        name='password'
        id='password'
        autoComplete="current-password"
        value={formData.password}
        onChange={(e) => setFormData({...formData, password: e.target.value})}
        className="auth-input"
      />
      <div className="text-right px-2">
        <button type="button" onClick={() => onSwitch('forgot')} className="text-xs text-gray-400 hover:text-pookie-pink">
          Forgot Password?
        </button>
      </div>
      <button type="submit" className="pookie-btn">
        Log In
      </button>
      <div className="mt-8 text-center text-sm text-gray-500">
        Don't have an account? <button onClick={() => onSwitch('signup')} className="text-pookie-pink font-bold hover:underline">Sign Up</button>
      </div>
    </form>
  );
}
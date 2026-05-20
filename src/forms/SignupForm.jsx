import { useState } from 'react';

export default function SignupForm({ onSignup, showError }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignup(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-center text-gray-500 mb-8 text-sm px-4">
        Start your cuddly journey today.
      </p>

      <input
        type="text"
        name='name'
        id='name'
        placeholder="Your Name"
        autoComplete="name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="auth-input"
      />
      <input
        type="email"
        name='email'
        id='email'
        placeholder="Email Address"
        autoComplete="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        className="auth-input"
      />
      <input
        type="password"
        placeholder="Password"
        name='password'
        id='password'
        autoComplete="new-password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        className="auth-input"
      />
      <button type="submit" className="pookie-btn">
        Create Account
      </button>

      <div className="mt-8 text-center text-sm text-gray-500">
        Already have an account? <button onClick={() => onSwitch('login')} className="text-pookie-pink font-bold hover:underline">Log In</button>
      </div>
    </form>
  );
}
import { useState } from 'react';

export default function ForgotForm({ onReset, onSwitch, showError }) {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      return showError("We need your email to find you, pookie! 🔍");
    }

    const isSuccess = onReset(email);
    if (isSuccess) setIsSent(true); 
  };

  if (isSent) {
    return (
      <div className="text-center animate-fadeIn">
        <p className="text-gray-500 mb-6 text-sm">
          Check your inbox! A magic link is on the way. 💌
        </p>
        <button
          onClick={() => onSwitch('login')}
          className="w-full bg-pookie-sky text-white py-4 rounded-2xl font-bold shadow-lg transition-all active:scale-95"
        >
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-center text-gray-500 mb-8 text-sm px-4">
        Enter your email to find your password.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          name='email'
          id='email'
          autoComplete="email"
          value={email}
          placeholder="Email Address"
          onChange={(e) => setEmail(e.target.value)}
          className="auth-input"
        />
        <button type="submit" className="pookie-btn">
          Send Reset Link
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500">
        <button onClick={() => onSwitch('login')} className="text-pookie-pink font-bold hover:underline">
          Back to Login
        </button>
      </div>
    </div>
  );
}
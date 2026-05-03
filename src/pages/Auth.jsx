import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoginFlow } from '../hooks/useLoginFlow';
import { validateEmail, validatePassword, sanitizeInput } from '../utils/validation';

export default function Auth() {
  const { handleLogin } = useLoginFlow();
  const [view, setView] = useState('login');
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [validationError, setValidationError] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const navigate = useNavigate();

  const showError = (msg) => {
    setValidationError(msg);
    setErrorShake(true);
    if (navigator.vibrate) navigator.vibrate(200);
    setTimeout(() => setErrorShake(false), 400);
  };

  const findUser = (email, password = null) => {
    const allUsers = JSON.parse(localStorage.getItem('pookieUsers') || '[]');
    return password
      ? allUsers.find(u => u.email === email && u.password === password)
      : allUsers.find(u => u.email === email);
  };

  const validateFields = (email, password, skipPassword = false) => {
    if (!validateEmail(email)) {
      showError("That doesn't look like a real email, sweetie! 💋");
      return false;
    }
    if (!skipPassword && !validatePassword(password)) {
      showError("Password must be 6+ chars, honey! ✨");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = sanitizeInput(formData.email);
    const cleanPassword = formData.password;
    const cleanName = sanitizeInput(formData.name || '');
    setValidationError('');

    if (view === 'signup') {
      if (!cleanName) {
        showError("Don't forget your name, pookie! 🌸");
        return;
      }

      if (!validateFields(cleanEmail, cleanPassword)) return;

      if (findUser(cleanEmail)) {
        showError("Looks like you're already a member, sunshine! ☀️");
        return;
      }

      const newUser = { name: cleanName || 'Pookie Friend', email: cleanEmail, password: cleanPassword };
      const allUsers = JSON.parse(localStorage.getItem('pookieUsers') || '[]');
      allUsers.push(newUser);
      localStorage.setItem('pookieUsers', JSON.stringify(allUsers));
      await handleLogin(newUser);
      navigate('/profile');

    } else if (view === 'login') {
  if (!validateEmail(cleanEmail)) {
    showError("That doesn't look like a real email, sweetie! 💋");
    return;
  }

  const foundUser = findUser(cleanEmail, cleanPassword);
  if (!foundUser) {
    showError("Oops! Wrong email or password, honey! 🫢");
    return;
  }
  await handleLogin(foundUser);
  navigate('/profile');

    } else if (view === 'forgot') {
      if (!validateFields(cleanEmail, null, true)) return;

      if (!findUser(cleanEmail)) {
        showError("Pookie, you haven't registered yet 🙃");
        return;
      }set
      setResetSent(true);
      setTimeout(() => {
        setView('login');
        setResetSent(false);
      }, 1500);
    }
  };

  const switchView = (newView) => {
    setView(newView);
    setValidationError('');
    setResetSent(false);
  };

  return (
    <div className="min-h-screen hero-bg flex items-center justify-center px-6 pt-20">
      <div className={`bg-white/80 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl w-full max-w-md border border-white transition-all duration-300 relative ${errorShake ? 'animate-shake ring-2 ring-pookie-pink' : ''}`}>

        {validationError && (
          <span className='absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-pookie-pink text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl animate-bounce whitespace-nowrap'>
            {validationError}
          </span>
        )}

        <h2 className="font-pookie text-4xl text-pookie-pink text-center mb-2">
          {view === 'login' && "Welcome Back! 🎀"}
          {view === 'signup' && "Join the Club! ✨"}
          {view === 'forgot' && "Lost your way? 🧸"}
        </h2>

        <p className="text-center text-gray-500 mb-8 text-sm px-4">
          {view === 'login' && "Your pookies missed you!"}
          {view === 'signup' && "Start your cuddly journey today."}
          {view === 'forgot' && !resetSent && "Enter your email to find your password."}
          {resetSent && "Check your inbox! A magic link is on the way. 💌"}
        </p>

        {!resetSent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {view === 'signup' && (
              <input
                type="text"
                value={formData.name}
                placeholder="Your Name"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none ring-1 ring-pookie-pink/20 focus:ring-2 focus:ring-pookie-pink outline-none transition-all"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            )}

            <input
              type="text"
              value={formData.email}
              placeholder="Email Address"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none transition-all ${validationError.includes('email') ? 'border-pookie-pink bg-pink-50' : 'border-transparent bg-gray-50 focus:ring-2 focus:ring-pookie-pink'}`}
            />

            {view !== 'forgot' && (
              <input
                type="password"
                value={formData.password}
                placeholder="Password"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none ring-1 ring-pookie-pink/20 focus:ring-2 focus:ring-pookie-pink outline-none transition-all"
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  if (e.target.value.length >= 6) setValidationError('');
                }}
              />
            )}

            {view === 'login' && (
              <div className="text-right px-2">
                <button
                  type="button"
                  onClick={() => switchView('forgot')} 
                  className="text-xs text-gray-400 hover:text-pookie-pink transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button type="submit" className="w-full bg-pookie-pink text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-pookie-pink-dark transition-all active:scale-95 mt-4">
              {view === 'login' && "Log In"}
              {view === 'signup' && "Create Account"}
              {view === 'forgot' && "Send Reset Link"}
            </button>
          </form>
        ) : (
          <button
            onClick={() => switchView('login')} 
            className="w-full bg-pookie-sky text-white py-4 rounded-2xl font-bold shadow-lg transition-all"
          >
            Back to Login
          </button>
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          {view === 'login' ? (
            <>Don't have an account? <button onClick={() => switchView('signup')} className="text-pookie-pink font-bold hover:underline">Sign Up</button></>
          ) : (
            <button onClick={() => switchView('login')} className="text-pookie-pink font-bold hover:underline">Back to Login</button>
          )}
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoginFlow } from '../hooks/useLoginFlow';
import { validateEmail, validatePassword, sanitizeInput } from '../utils/validation';
import LoginForm from '../forms/LoginForm';
import SignupForm from '../forms/SignupForm';
import ForgotForm from '../forms/ForgotForm';

export default function Auth() {
  const { handleLogin } = useLoginFlow();
  const [view, setView] = useState('login');
  const [validationError, setValidationError] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const navigate = useNavigate();


  const getUsers = () => JSON.parse(localStorage.getItem('pookieUsers') || '[]');
  const saveUsers = (users) => localStorage.setItem('pookieUsers', JSON.stringify(users));

  const findUser = (email, password = null) => {
    const allUsers = getUsers();
    return password !== null
      ? allUsers.find(u => u.email === email && u.password === password)
      : allUsers.find(u => u.email === email);
  };

  const showError = (msg) => {
    setValidationError(msg);
    setErrorShake(true);
    if (navigator.vibrate) navigator.vibrate(200);
    setTimeout(() => setErrorShake(false), 400);
  };
  
  const onLogin = async (rawData) => {
    setValidationError('');

    const email = sanitizeInput(rawData.email);
    const password = rawData.password;

    if (!validateEmail(email)) return showError("That email isn't right, honey! 💋");
    
    const user = findUser(email, password);
    if (!user) return showError("Oops! Wrong email or password, honey! 🫢");

    await handleLogin(user);
    navigate('/profile');
  };

  const onSignup = async (rawData) => {
    setValidationError('');
    const email = sanitizeInput(rawData.email);
    const name = sanitizeInput(rawData.name);
    const password = rawData.password;

    if (!name) return showError("Don't forget your name, pookie! 🌸");
    if (!validateEmail(email)) return showError("Check that email, sunshine! ☀️");
    if (!validatePassword(password)) return showError("Password must be 6+ chars! ✨");

    if (findUser(email)) return showError("You're already a member! ☀️");

    const newUser = { name, email, password };

    const allUsers = getUsers();
    saveUsers([...allUsers, newUser]);
    
    await handleLogin(newUser);
    navigate('/profile');
  };

  const onReset = (email) => {
    setValidationError('');
    const cleanEmail = sanitizeInput(email);

    if (!validateEmail(cleanEmail)) {
      showError("Check that email, sweetie! 🙃");
      return false; 
    }

    if (!findUser(cleanEmail)) {
      showError("Pookie, you haven't registered yet 🙃");
      return false;
    }

    return true; 
  };

  const handleSwitchView = (newView) => {
    setValidationError(''); 
    setView(newView);
  }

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

        {view === 'login' && <LoginForm onLogin={onLogin} onSwitch={handleSwitchView} showError={showError} />}
        {view === 'signup' && <SignupForm onSignup={onSignup} onSwitch={handleSwitchView} showError={showError} />}
        {view === 'forgot' && <ForgotForm onReset={onReset} onSwitch={handleSwitchView} showError={showError} />}
        
      </div>
    </div>
  );
}
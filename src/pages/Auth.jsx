import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { validateEmail, validatePassword, sanitizeInput } from '../utils/validation';

export default function Auth({ }) {
  const { login } = useContext(ShopContext);
  const [view, setView] = useState('login');
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [validationError, setValidationError] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const navigate = useNavigate();


  const triggerError =()=> {
    setErrorShake(true);
    if (navigator.vibrate) navigator.vibrate(200);
    setTimeout(() => setErrorShake(false), 400);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = sanitizeInput(formData.email);
    const cleanPassword = formData.password;
    const cleanName = sanitizeInput(formData.name || "");
    setValidationError("");
    
    if(!validateEmail(cleanEmail)){
      setValidationError("That doesn't look like a real email, sweetie!💋");
      triggerError(); 
      return;
    }

    if (view !== 'forgot' && !validatePassword(cleanPassword)) {
      setValidationError("Password must be 6+ chars, honey! ✨");
      triggerError();
      return;
    }

    const allUsers = JSON.parse(localStorage.getItem('pookieUsers') || '[]');
    
    if (view === 'signup'){
      const userExists = allUsers.find(u => u.email === formData.email);

      if (userExists) {
        setValidationError("Looks like you're already a member, sunshine! ☀️");
        triggerError();
        return;
      }

      const newUser = {
        name: formData.name || 'Pookie Friend',
        email: formData.email,
        password: formData.password
      };

      allUsers.push(newUser);
      localStorage.setItem('pookieUsers', JSON.stringify(allUsers));
      login(newUser);
      navigate('/profile');
      return;
    } else if (view == 'login'){
      const foundUser = allUsers.find(u => u.email === formData.email && u.password === formData.password);

      if (foundUser){
        login(foundUser);
        navigate('/profile');
        return;
      } else {
        setValidationError("Oops! Wrong email or password, honey! 🫢");
        triggerError();
        return;
      }
    } else if (view === 'forgot') {
      setResetSent(true);
      // simulation
      setTimeout(() => {
        alert("Magic link sent! ✨)");
        setView('login');
        setResetSent(false);
      }, 1500);
      return;
    }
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
                placeholder="Your Name"
                required
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none ring-1 ring-pookie-pink/20 focus:ring-2 focus:ring-pookie-pink outline-none transition-all"
                onChange={(e) =>setFormData({...formData, name: e.target.value})}
              />
            )}
            
            <input
              type="email"
              value={formData.email}
              placeholder="Email Address"
              required
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              onBlur={() => {
              if (!validateEmail(formData.email)) {
                setValidationError("Check that email format! 🧐");
              } else {
                setValidationError(""); 
              }
            }}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none transition-all ${validationError.includes('email') ? 'border-pookie-pink bg-pink-50' : 'border-transparent bg-gray-50 focus:ring-2 focus:ring-pookie-pink'}`}
            />
            {view !== 'forgot' && (
              <input
                type="password"
                placeholder="Password"
                required
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none ring-1 ring-pookie-pink/20 focus:ring-2 focus:ring-pookie-pink outline-none transition-all"
                onChange={(e) => {setFormData({...formData, password: e.target.value});
                if (e.target.value.length >= 6) setValidationError('');}}
              />
            )}

            {view === 'login' && (
              <div className="text-right px-2">
                <button 
                  type="button"
                  onClick={() => {setView('forgot'); setValidationError('');}}
                  className="text-xs text-gray-400 hover:text-pookie-pink transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button className="w-full bg-pookie-pink text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-pookie-pink-dark transition-all active:scale-95 mt-4">
              {view === 'login' && "Log In"}
              {view === 'signup' && "Create Account"}
              {view === 'forgot' && "Send Reset Link"}
            </button>
          </form>
        ) : (
          <button 
            onClick={() => { setView('login'); setResetSent(false); }}
            className="w-full bg-pookie-sky text-white py-4 rounded-2xl font-bold shadow-lg transition-all"
          >
            Back to Login
          </button>
        )}

       <div className="mt-8 text-center text-sm text-gray-500">
          {view === 'login' ? (
            <>Don't have an account? <button onClick={() => {setView('signup'); setValidationError('');}} className="text-pookie-pink font-bold hover:underline">Sign Up</button></>
          ) : (
            <button onClick={() => { setView('login'); setResetSent(false); setValidationError(''); }} className="text-pookie-pink font-bold hover:underline">Back to Login</button>
          )}
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from "react";
import { validateEmail, sanitizeInput } from "../utils/validation";
import { InstagramIcon, PinterestIcon, SpotifyIcon } from "./icons/Icon";


export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); 
  const [validationError, setValidationError] = useState("");
  const [errorShake, setErrorShake] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem('pookie_member_email');
    if (savedEmail) {
      setStatus('success');
      setEmail(savedEmail);
    }
  }, []);

  const triggerError =(msg)=> {
    setValidationError(msg);
    setErrorShake(true);
    if (navigator.vibrate) navigator.vibrate(200);
    setTimeout(() => setErrorShake(false), 400);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    const cleanEmail = sanitizeInput(email);

    if (!cleanEmail) {
      triggerError("Email is required, darling! 🎀");
      return;
    }

    if (!validateEmail(cleanEmail)) {
      triggerError("That doesn't look like a real email, sweetie! 💋");
      return;
    }

    const existingMember = localStorage.getItem('pookie_member_email');
    if (existingMember === cleanEmail) {
      triggerError("Looks like you're already in the club, honey! 🌈");
      return;
    }

    setStatus('loading');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      localStorage.setItem('pookie_member_email', cleanEmail);
      
      console.log("Signed up with:", cleanEmail.toLowerCase());
      setStatus('success');
      setEmail('');
    } catch (err) {
      setStatus('idle');
      triggerError("Oops! Something went wrong. Try again?");
    }
    
  }

  return (
    <div className={`mt-20 p-10 bg-pookie-pink rounded-[3rem] text-center text-white transition-transform ${errorShake ? 'animate-shake' : ''}`}>
        <h2 className="text-3xl font-display mb-4">Join the Pookie Club 🎀</h2>
        <p className="mb-8 opacity-90">Follow us for daily doses of cuteness and exclusive drops!</p>
        
        <div className="flex justify-center gap-6 text-3xl">
          <a href="#">
            <InstagramIcon className="w-6 h-6 fill-white hover:scale-130 transition-transform duration-300" />
          </a>
          <a href="#">
            <PinterestIcon className="w-6 h-6 fill-white hover:scale-130 transition-transform duration-300" />
          </a>
          <a href="#">
            <SpotifyIcon className="w-6 h-6 fill-white hover:scale-130 transition-transform duration-300" />
          </a>
        </div>
        {status === 'success' ? (
          <div className="py-8 animate-in fade-in zoom-in duration-500">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold">You're in the club!</h3>
            <p className="opacity-90">Check your inbox for something sweet soon. 🍬</p>
            <button 
            onClick={() => { localStorage.removeItem('pookie_club_member'); setStatus('idle'); }}
            className="mt-6 text-xs underline opacity-50 hover:opacity-100"
          >
            Not you? Click to reset
          </button>
          </div>
        ):(
            <>
            <form onSubmit={handleSubmit}>
          <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-0 max-w-md mx-auto bg-white rounded-full p-2 shadow-sm border border-pookie-pink/10 focus-within:ring-2 focus-within:ring-pookie-pink/30 transition-all">
            <input 
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="pookie@email.com" 
              className="px-6 py-3 rounded-full text-pookie-black outline-none w-full bg-transparent"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full md:w-auto bg-pookie-black text-white px-10 py-3 rounded-full font-bold hover:bg-pookie-pink transition-all active:scale-95 whitespace-nowrap">
              {status === 'loading' ? 'Sending...' : 'Join ✨'}
              {validationError && (
                <p className="mt-4 text-sm text-red-100 font-medium">{validationError}</p>
              )}
            </button>
          </div>
        </form>
        </>
        )

        }
        
      </div>
  );
}
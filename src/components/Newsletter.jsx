import { useState, useEffect, useCallback } from "react";
import { validateEmail, sanitizeInput } from "../utils/validation";
import { InstagramIcon, PinterestIcon, SpotifyIcon } from "./icons/Icon";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

function SubscribedView({ statusLabel, onReset, onUnsubscribe }) {
  return (
    <div className="py-8 animate-in fade-in zoom-in duration-500">
      <div className="text-5xl mb-4">
        {statusLabel === "success" ? "🎉" : "🌈"}
      </div>
      <h3 className="text-2xl font-bold">
        {statusLabel === "success"
          ? "You're in the club!"
          : "You're already in the club, honey!"}
      </h3>
      <p className="opacity-90">
        {statusLabel === "success"
          ? "Check your inbox for something sweet soon. 🍬"
          : ""}
      </p>
      <div className="flex gap-6 justify-center mt-6">
        <button
          onClick={onReset}
          className="text-s underline opacity-80 hover:opacity-100"
        >
          Not you? Click to change.
        </button>
        <button
          onClick={onUnsubscribe}
          className="text-s underline opacity-80 hover:opacity-100"
        >
          Unsubscribe
        </button>
      </div>
    </div>
  );
}

const STRAPI_URL = "http://localhost:1337";
const STORAGE_KEY = "pookie_member_email";

export default function Newsletter() {
  const { user } = useAuth();
  const { setMessage } = useShop();

  const [email, setEmail] = useState("");
  const [validationError, setValidationError] = useState("");
  const [errorShake, setErrorShake] = useState(false);
  const [status, setStatus] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) ? "already" : "idle";
  });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const userEmail = user?.email?.toLowerCase();

    if (!user && !stored) {
      setStatus("idle");
      return;
    }
    if (userEmail && stored === userEmail) {
      setStatus("already");
      setEmail(stored);
    }
  }, [user]);

  const triggerError = useCallback((msg) => {
    setValidationError(msg);
    setErrorShake(true);
    navigator.vibrate?.(200);
    setTimeout(() => setErrorShake(false), 400);
  }, []);

  const handleReset = useCallback(() => {
    setStatus("idle");
    setEmail("");
    setValidationError("");
    setMessage?.("Please enter the email you'd like to subscribe with. 💌");
  }, [setMessage]);

  const handleUnsubscribe = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setStatus("idle");
    setEmail("");
    setValidationError("");
    setMessage?.("You've been unsubscribed. 👋");
  }, [setMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    const cleanEmail = sanitizeInput(email).toLowerCase();

    if (!cleanEmail) return triggerError("Email is required, darling! 🎀");
    if (!validateEmail(cleanEmail)) return triggerError("Invalid email, sweetie! 💋");

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === cleanEmail || user?.email?.toLowerCase() === cleanEmail) {
      setStatus("already");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(`${STRAPI_URL}/api/subscribers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: { email: cleanEmail }
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error && data.error.message.toLowerCase().includes("unique")) {
          localStorage.setItem(STORAGE_KEY, cleanEmail);
          setStatus("already");
          setEmail(cleanEmail);
          return;
        }
        throw new Error(data.error?.message || "Failed to subscribe");
      }

      localStorage.setItem(STORAGE_KEY, cleanEmail);
      setStatus("success");
      setEmail(cleanEmail);
      
    } catch (error) {
      console.error("Newsletter error:", error);
      setStatus("idle");
      triggerError("Oops! Something went wrong. Try again? 💔");
    }
  };

  const isSubscribed = status === "success" || status === "already";

  return (
    <div
      className={`mt-20 p-10 bg-pookie-pink rounded-[3rem] text-center text-white transition-transform ${
        errorShake ? "animate-shake" : ""
      }`}
    >
      <h2 className="text-3xl font-display mb-4">Join the Pookie Club 🎀</h2>
      <p className="mb-8 opacity-90">
        Follow us for daily doses of cuteness and exclusive drops!
      </p>

      <div className="flex justify-center gap-6 text-3xl">
        <a href="#" aria-label="Instagram">
          <InstagramIcon className="w-6 h-6 fill-white hover:scale-130 transition-transform duration-300" />
        </a>
        <a href="#" aria-label="Pinterest">
          <PinterestIcon className="w-6 h-6 fill-white hover:scale-130 transition-transform duration-300" />
        </a>
        <a href="#" aria-label="Spotify">
          <SpotifyIcon className="w-6 h-6 fill-white hover:scale-130 transition-transform duration-300" />
        </a>
      </div>

      {isSubscribed ? (
        <SubscribedView
          email={email}
          statusLabel={status}
          onReset={handleReset}
          onUnsubscribe={handleUnsubscribe}
        />
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-0 max-w-md mx-auto bg-white rounded-full p-2 shadow-sm border border-pookie-pink/10 focus-within:ring-2 focus-within:ring-pookie-pink/30 transition-all">
            <input
              type="email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="enter your email"
              aria-label="Email address"
              className="px-6 py-3 rounded-full text-pookie-black outline-none w-full bg-transparent"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full md:w-auto bg-pookie-black text-white px-10 py-3 rounded-full font-bold hover:bg-pookie-pink transition-all active:scale-95 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Sending..." : "Submit"}
            </button>
          </div>
          {validationError && (
            <p role="alert" className="mt-4 text-sm text-red-100 font-medium">
              {validationError}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
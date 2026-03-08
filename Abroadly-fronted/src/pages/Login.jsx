import React, { useState, useContext } from "react";
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { registerUser, loginUser, signInWithGoogle } from '../services/authService';

const Login = () => {
  // Form state
  const [state, setState] = useState("Sign Up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  
  // UI state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Context & Navigation
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();

  // Form submission handler
  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (state === "Sign Up") {
        // Register new user
        const result = await registerUser(email, password, name, 'student');
        setUser(result.user);
        console.log('✅ Registration successful:', result.user.name);
        navigate('/'); // Redirect to homepage
      } else {
        // Login existing user
        const result = await loginUser(email, password);
        setUser(result.user);
        console.log('✅ Login successful:', result.user.name);
        navigate('/'); // Redirect to homepage
      }
    } catch (error) {
      console.error('❌ Authentication error:', error);
      
      // Extract error message
      const errorMessage = 
        error.response?.data?.message || 
        error.message || 
        'Something went wrong. Please try again.';
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Google Sign-In handler
  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);

    try {
      const result = await signInWithGoogle();
      setUser(result.user);
      console.log('✅ Google sign-in successful:', result.user.name);
      navigate('/');
    } catch (error) {
      console.error('❌ Google sign-in error:', error);
      
      const errorMessage = 
        error.response?.data?.message || 
        error.message || 
        'Google sign-in failed. Please try again.';
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
        <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
          
          {/* Header */}
          <p className="text-2xl font-semibold">
            {state === "Sign Up" ? "Create Account" : "Login"}
          </p>

          <p>
            Please {state === "Sign Up" ? "sign up" : "log in"} to continue with Abroadly
          </p>

          {/* Error Message */}
          {error && (
            <div className="w-full bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Full Name (Only for Sign Up) */}
          {state === "Sign Up" && (
            <div className="w-full">
              <p>Full Name</p>
              <input
                className="border border-zinc-300 rounded w-full p-2 mt-1"
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
                placeholder="Enter your full name"
                disabled={loading}
              />
            </div>
          )}

          {/* Email */}
          <div className="w-full">
            <p>Email</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-1"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
              placeholder="your@email.com"
              disabled={loading}
            />
          </div>

          {/* Password */}
          <div className="w-full">
            <p>Password</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-1"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
              placeholder="Enter password (min 6 characters)"
              disabled={loading}
              minLength={6}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white w-full py-2 rounded-md text-base hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading...
              </span>
            ) : (
              state === "Sign Up" ? "Create Account" : "Login"
            )}
          </button>

          {/* Divider */}
          <div className="w-full flex items-center gap-2 my-2">
            <div className="flex-1 h-px bg-zinc-300"></div>
            <p className="text-zinc-400 text-xs">OR</p>
            <div className="flex-1 h-px bg-zinc-300"></div>
          </div>

          {/* Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="border border-zinc-300 w-full py-2 rounded-md text-base flex items-center justify-center gap-2 hover:bg-zinc-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {loading ? 'Processing...' : 'Continue with Google'}
          </button>

          {/* Toggle between Sign Up / Login */}
          {state === "Sign Up" ? (
            <p>
              Already have an account?{' '}
              <span
                onClick={() => !loading && setState("Login")}
                className="text-primary underline cursor-pointer hover:text-primary/80"
              >
                Login here
              </span>
            </p>
          ) : (
            <p>
              Create a new account?{' '}
              <span
                onClick={() => !loading && setState("Sign Up")}
                className="text-primary underline cursor-pointer hover:text-primary/80"
              >
                Click here
              </span>
            </p>
          )}

          {/* Terms & Privacy (Optional) */}
          {state === "Sign Up" && (
            <p className="text-xs text-zinc-400 mt-2">
              By signing up, you agree to our{' '}
              <a href="/terms" className="text-primary underline">Terms</a>
              {' '}and{' '}
              <a href="/privacy" className="text-primary underline">Privacy Policy</a>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
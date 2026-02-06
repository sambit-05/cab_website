import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  ArrowRight,
  Github,
  Chrome,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("sambit@gmail.com");
  const [password, setPassword] = useState("Admin@123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "sambit@gmail.com" && password === "Admin@123") {
      // Success! Redirect to home
      navigate("/");
    } else {
      setError("Invalid credentials. Please use the hardcoded details.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6 bg-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-10 rounded-[40px] border border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.06)] bg-white"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black mb-3 text-black">Welcome</h1>
          <p className="text-gray-400 font-bold text-sm">
            Login with your SkyCab credentials
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-bold"
          >
            <AlertCircle size={16} />
            {error}
          </motion.div>
        )}

        <form className="space-y-6" onSubmit={handleLogin}>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
                size={20}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 pl-12 pr-4 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-yellow-400 outline-none transition-all text-black"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">
                Password
              </label>
              <a
                href="#"
                className="text-xs text-yellow-600 font-bold hover:underline"
              >
                Forgot?
              </a>
            </div>
            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
                size={20}
              />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 pl-12 pr-12 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-yellow-400 outline-none transition-all text-black"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-5 rounded-2xl font-black text-lg hover:bg-gray-900 transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-2"
          >
            LOGIN
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100"></div>
          </div>
          <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
            <span className="bg-white px-4 text-gray-400">
              Or continue with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-3 py-4 px-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all border border-gray-100 font-bold text-sm text-black">
            <Chrome size={18} />
            Google
          </button>
          <button className="flex items-center justify-center gap-3 py-4 px-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all border border-gray-100 font-bold text-sm text-black">
            <Github size={18} />
            Github
          </button>
        </div>

        <p className="text-center mt-8 text-sm font-bold text-gray-400">
          New to SkyCab?{" "}
          <Link
            to="/register"
            className="text-black font-black hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;

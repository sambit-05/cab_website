import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Car, User, LogIn, Menu, X, Landmark } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: "SkyCab S1", path: "/" },
    { name: "Electric", path: "/electric" },
    { name: "Rentals", path: "/rentals" },
    { name: "Enterprise", path: "/enterprise" },
  ];

  return (
    <nav className="fixed top-0 w-full z-[2000] bg-white border-b border-gray-100 px-6 py-4 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-black p-1.5 rounded-lg">
            <Car size={24} color="#fcd34d" />
          </div>
          <span className="text-2xl font-black italic tracking-tighter">
            SKY<span className="text-gray-500">CAB</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-bold tracking-tight transition-colors hover:text-black ${
                location.pathname === link.path ? "text-black" : "text-gray-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="hidden md:flex items-center gap-2 px-6 py-2.5 text-sm font-bold bg-gray-100 hover:bg-gray-200 rounded-lg transition-all"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="hidden md:flex bg-black text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-800 transition-all"
          >
            Sign Up
          </Link>

          <button
            className="lg:hidden p-2 text-black"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white border-b md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold"
                >
                  {link.name}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <Link
                  to="/login"
                  className="flex justify-center bg-gray-100 py-3 rounded-xl font-bold"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex justify-center bg-black text-white py-3 rounded-xl font-bold"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

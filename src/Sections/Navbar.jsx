import React, { useState } from "react";
import { motion } from "motion/react";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact" },
];

function Navigation({ onNavigate }) {
  return (
    <ul className="nav-ul">
      {navItems.map((item) => (
        <li key={item.id} className="nav-li">
          <button
            className="nav-link"
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setIsOpen(false); // close mobile menu
  };

  return (
    <div className="fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <button
            onClick={() => handleScroll("home")}
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
          >
            Soumya
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white sm:hidden"
          >
            <img
              src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
              className="w-6 h-6"
              alt="menu"
            />
          </button>

          <nav className="hidden sm:flex">
            <Navigation onNavigate={handleScroll} />
          </nav>
        </div>
      </div>

      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <nav className="pb-5">
            <Navigation onNavigate={handleScroll} />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;

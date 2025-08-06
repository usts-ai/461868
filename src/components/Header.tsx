import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaBell, FaUser, FaSearch, FaHeart } from 'react-icons/fa';

interface HeaderProps {
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      pointerEvents: 'none',
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    },
    open: {
      opacity: 1,
      y: 0,
      pointerEvents: 'auto',
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  };

  return (
    <header className="relative z-30">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-800 px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <h1 className="text-white text-xl font-bold mr-2">GeekEvents</h1>
            <motion.div
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop"
              }}
            />
          </motion.div>

          <div className="flex items-center space-x-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="text-white p-2 rounded-full relative"
            >
              <FaBell className="text-lg" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-4 h-4 flex items-center justify-center rounded-full">2</span>
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="text-white p-2 rounded-full"
            >
              <FaHeart className="text-lg" />
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="text-white md:hidden"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div className="px-4 py-3 bg-white shadow-md">
        <form onSubmit={handleSearch} className="flex items-center relative">
          <input
            type="text"
            placeholder="Rechercher un événement..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-2 px-10 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
          <FaSearch className="absolute left-4 text-gray-500" />
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="absolute right-2 bg-purple-600 text-white p-2 rounded-full"
          >
            <FaSearch className="text-sm" />
          </motion.button>
        </form>
      </div>

      {/* Mobile menu */}
      <motion.div
        variants={menuVariants}
        initial="closed"
        animate={isMenuOpen ? "open" : "closed"}
        className="absolute w-full bg-white shadow-lg rounded-b-xl overflow-hidden"
      >
        <nav className="py-2">
          <ul>
            <li>
              <a href="#" className="block px-6 py-3 hover:bg-gray-100 transition-colors flex items-center space-x-3">
                <FaUser className="text-purple-600" />
                <span>Mon profil</span>
              </a>
            </li>
            <li>
              <a href="#" className="block px-6 py-3 hover:bg-gray-100 transition-colors flex items-center space-x-3">
                <FaHeart className="text-purple-600" />
                <span>Mes favoris</span>
              </a>
            </li>
            <li>
              <a href="#" className="block px-6 py-3 hover:bg-gray-100 transition-colors flex items-center space-x-3">
                <FaBell className="text-purple-600" />
                <span>Notifications</span>
              </a>
            </li>
          </ul>
        </nav>
      </motion.div>
    </header>
  );
};

export default Header;

import React from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaCalendarAlt, FaHeart, FaUser, FaPlusCircle } from 'react-icons/fa';

const Footer: React.FC = () => {
  const navItems = [
    { icon: FaHome, label: 'Accueil', active: true },
    { icon: FaCalendarAlt, label: 'Agenda', active: false },
    { icon: FaPlusCircle, label: 'Ajouter', active: false },
    { icon: FaHeart, label: 'Favoris', active: false },
    { icon: FaUser, label: 'Profil', active: false },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-30">
      <div className="flex justify-around items-center px-2 py-2">
        {navItems.map((item, index) => (
          <motion.button
            key={index}
            whileTap={{ scale: 0.9 }}
            className="relative flex flex-col items-center justify-center px-2 py-1"
          >
            {index === 2 ? (
              <motion.div
                className="flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-600 w-12 h-12 rounded-full -mt-5 shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <item.icon className="text-white text-xl" />
              </motion.div>
            ) : (
              <>
                <item.icon 
                  className={`text-xl ${item.active ? 'text-purple-600' : 'text-gray-500'}`} 
                />
                <span 
                  className={`text-xs mt-1 ${item.active ? 'text-purple-600 font-medium' : 'text-gray-500'}`}
                >
                  {item.label}
                </span>
                {item.active && (
                  <motion.div
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full"
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </>
            )}
          </motion.button>
        ))}
      </div>
      <motion.div 
        className="h-[env(safe-area-inset-bottom)] bg-white" 
        initial={{ height: 0 }}
        animate={{ height: "env(safe-area-inset-bottom)" }}
      />
    </footer>
  );
};

export default Footer;

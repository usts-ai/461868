import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Event } from '../data/events';

interface FeaturedEventsProps {
  events: Event[];
}

const FeaturedEvents: React.FC<FeaturedEventsProps> = ({ events }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredEvents = events.filter(event => event.featured);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => 
        prev === featuredEvents.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    
    return () => clearInterval(timer);
  }, [featuredEvents.length]);
  
  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  if (featuredEvents.length === 0) return null;

  return (
    <div className="relative overflow-hidden rounded-xl mb-6">
      <div className="aspect-[2/1] md:aspect-[3/1]">
        {featuredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: currentIndex === index ? 1 : 0,
              scale: currentIndex === index ? 1 : 1.1,
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div className="relative w-full h-full">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80" />
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ 
                  y: currentIndex === index ? 0 : 20,
                  opacity: currentIndex === index ? 1 : 0
                }}
                transition={{ 
                  duration: 0.6,
                  delay: 0.2,
                  ease: "easeOut"
                }}
                className="absolute bottom-0 left-0 p-4 text-white w-full"
              >
                <span className="bg-purple-600 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
                  {event.category === 'convention' ? 'Convention' :
                   event.category === 'expo' ? 'Exposition' :
                   event.category === 'concert' ? 'Concert' : 'Compétition'}
                </span>
                <h2 className="text-xl font-bold mb-1">{event.title}</h2>
                <p className="text-sm text-gray-200 line-clamp-2">{event.description}</p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-3 bg-white text-purple-800 font-medium py-2 px-4 rounded-lg text-sm"
                >
                  En savoir plus
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {featuredEvents.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentIndex === index ? 'bg-white w-4' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedEvents;

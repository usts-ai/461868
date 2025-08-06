import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaTicketAlt, FaHeart } from 'react-icons/fa';
import { Event } from '../data/events';

interface EventCardProps {
  event: Event;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ 
  event, 
  isFavorite = false, 
  onToggleFavorite 
}) => {
  const formattedDate = new Date(event.date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg relative mb-4"
    >
      {event.featured && (
        <div className="absolute top-0 left-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg z-10">
          À ne pas manquer
        </div>
      )}
      
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={() => onToggleFavorite && onToggleFavorite(event.id)}
        className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md z-10"
      >
        <FaHeart className={`${isFavorite ? 'text-red-500' : 'text-gray-300'} text-lg`} />
      </motion.button>
      
      <div className="relative h-48 overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-60" />
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800">{event.title}</h3>
        
        <div className="flex items-center mt-2 text-gray-600">
          <FaCalendarAlt className="mr-2 text-purple-500" />
          <span className="text-sm">{formattedDate} • {event.time}</span>
        </div>
        
        <div className="flex items-center mt-2 text-gray-600">
          <FaMapMarkerAlt className="mr-2 text-purple-500" />
          <span className="text-sm">{event.location}, {event.city}</span>
        </div>
        
        <div className="flex items-center mt-2 text-gray-600">
          <FaTicketAlt className="mr-2 text-purple-500" />
          <span className="text-sm">{event.price > 0 ? `${event.price}€` : 'Gratuit'}</span>
        </div>
        
        <div className="mt-3">
          <p className="text-gray-600 text-sm line-clamp-2">{event.description}</p>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-1">
          {event.tags.map((tag, index) => (
            <span 
              key={index} 
              className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 w-full bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center"
        >
          Voir les détails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default EventCard;

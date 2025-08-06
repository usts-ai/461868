import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import FeaturedEvents from '../components/FeaturedEvents';
import EventCard from '../components/EventCard';
import Footer from '../components/Footer';
import { Event, events } from '../data/events';

const HomePage: React.FC = () => {
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(events);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    city: 'all',
    priceRange: [0, 100] as [number, number],
  });

  // Effet de chargement simulé
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Filtrage des événements
  useEffect(() => {
    let result = [...events];
    
    // Filtrer par catégorie
    if (filters.category !== 'all') {
      result = result.filter(event => event.category === filters.category);
    }
    
    // Filtrer par ville
    if (filters.city !== 'all') {
      result = result.filter(event => event.city === filters.city);
    }
    
    // Filtrer par prix
    result = result.filter(event => event.price <= filters.priceRange[1]);
    
    // Filtrer par recherche
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(event => 
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    setFilteredEvents(result);
  }, [filters, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: {
    category: string;
    city: string;
    priceRange: [number, number];
  }) => {
    setFilters(newFilters);
  };

  const toggleFavorite = (eventId: string) => {
    setFavorites(prev => {
      if (prev.includes(eventId)) {
        return prev.filter(id => id !== eventId);
      } else {
        return [...prev, eventId];
      }
    });
    
    // Effet de vibration (simulé sur mobile)
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header onSearch={handleSearch} />
      
      <main className="pb-24">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)]">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-16 h-16 border-4 border-t-purple-600 border-purple-300 rounded-full"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-gray-600 font-medium"
            >
              Chargement des événements...
            </motion.p>
          </div>
        ) : (
          <div className="container mx-auto px-4 pt-4">
            <FilterBar onFilterChange={handleFilterChange} />
            
            <FeaturedEvents events={events} />
            
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Événements à venir</h2>
                <span className="text-sm text-gray-500">{filteredEvents.length} trouvés</span>
              </div>
              
              <AnimatePresence>
                {filteredEvents.length > 0 ? (
                  <motion.div 
                    layout
                    className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    {filteredEvents.map(event => (
                      <motion.div
                        key={event.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <EventCard
                          event={event}
                          isFavorite={favorites.includes(event.id)}
                          onToggleFavorite={toggleFavorite}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-16"
                  >
                    <img 
                      src="https://images.pexels.com/photos/4226119/pexels-photo-4226119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                      alt="Aucun événement trouvé" 
                      className="w-32 h-32 object-cover rounded-full mb-4 opacity-70"
                    />
                    <h3 className="text-lg font-medium text-gray-700">Aucun événement trouvé</h3>
                    <p className="text-gray-500 text-center mt-2">
                      Essayez d'ajuster vos filtres ou votre recherche
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setFilters({
                          category: 'all',
                          city: 'all',
                          priceRange: [0, 100]
                        });
                        setSearchQuery('');
                      }}
                      className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg"
                    >
                      Réinitialiser les filtres
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;

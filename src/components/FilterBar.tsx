import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaMapMarkerAlt, FaCalendarAlt, FaCoins } from 'react-icons/fa';
import { categories, cities } from '../data/events';

interface FilterBarProps {
  onFilterChange: (filters: {
    category: string;
    city: string;
    priceRange: [number, number];
  }) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ onFilterChange }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  
  const applyFilters = () => {
    onFilterChange({
      category: selectedCategory,
      city: selectedCity,
      priceRange
    });
    setIsFilterOpen(false);
  };
  
  const filterVariants = {
    closed: {
      height: 0,
      opacity: 0,
      pointerEvents: 'none' as const,
      transition: {
        duration: 0.3
      }
    },
    open: {
      height: 'auto',
      opacity: 1,
      pointerEvents: 'auto' as const,
      transition: {
        duration: 0.4
      }
    }
  };
  
  return (
    <div className="bg-white px-4 py-3 shadow-sm mb-4 sticky top-0 z-20">
      <div className="flex justify-between items-center">
        <div className="flex space-x-1 overflow-x-auto scrollbar-hide py-1">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedCategory(category.id);
                onFilterChange({
                  category: category.id,
                  city: selectedCity,
                  priceRange
                });
              }}
              className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </div>
        
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="bg-gray-100 p-2 rounded-full"
        >
          <FaFilter className={isFilterOpen ? 'text-purple-600' : 'text-gray-500'} />
        </motion.button>
      </div>
      
      <motion.div
        variants={filterVariants}
        initial="closed"
        animate={isFilterOpen ? 'open' : 'closed'}
        className="overflow-hidden"
      >
        <div className="pt-4 pb-2 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <FaMapMarkerAlt className="mr-2 text-purple-600" />
              Ville
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <FaCoins className="mr-2 text-purple-600" />
              Prix maximum: {priceRange[1]}€
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
              className="w-full accent-purple-600"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <FaCalendarAlt className="mr-2 text-purple-600" />
              Date
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm">
                Ce mois-ci
              </button>
              <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm">
                Prochains 3 mois
              </button>
              <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm">
                Ce week-end
              </button>
              <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm">
                Toutes les dates
              </button>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={applyFilters}
            className="w-full bg-purple-600 text-white py-2 rounded-lg font-medium"
          >
            Appliquer les filtres
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default FilterBar;

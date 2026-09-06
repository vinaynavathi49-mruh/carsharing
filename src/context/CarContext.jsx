import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { MOCK_CARS } from '../data/mockCars';
import * as carService from '../services/carService';
import * as favoriteService from '../services/favoriteService';
import { isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CarContext = createContext();

export function CarProvider({ children }) {
  const { currentUser, isAuthenticated } = useAuth();
  const { addToast } = useToast();

  const [cars, setCars] = useState(() => {
    const saved = localStorage.getItem('driveshare_cars');
    if (saved && !isSupabaseConfigured) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved cars', e);
      }
    }
    return isSupabaseConfigured ? [] : MOCK_CARS;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('driveshare_favorites');
    if (saved && !isSupabaseConfigured) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse favorites', e);
      }
    }
    return currentUser?.savedCarIds || ['car-1', 'car-3', 'car-8'];
  });

  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [searchLoading, setSearchLoading] = useState(false);

  // Hydrate cars + favorites from Supabase when configured.
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let active = true;
    (async () => {
      setLoading(true);
      try {
        const data = await carService.getCars();
        if (active) setCars(data);
      } catch (e) {
        console.error('Failed to load cars', e);
      } finally {
        if (active) setLoading(false);
      }
    })();

    if (currentUser?.id) {
      favoriteService
        .getFavorites(currentUser.id)
        .then((ids) => { if (active) setFavorites(ids); })
        .catch(() => {});
    }
    return () => { active = false; };
  }, [currentUser?.id]);

  const [filters, setFilters] = useState({
    city: 'All Cities',
    category: 'all',
    priceRange: [0, 50000],
    fuel: 'All',
    transmission: 'All',
    seats: 'All',
    minRating: 0,
    searchQuery: '',
    sortBy: 'recommended',
    instantBookOnly: false,
    superhostOnly: false
  });

  useEffect(() => {
    if (!isSupabaseConfigured && !currentUser) return;
    localStorage.setItem('driveshare_cars', JSON.stringify(cars));
  }, [cars, isSupabaseConfigured, currentUser]);

  useEffect(() => {
    localStorage.setItem('driveshare_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // When Supabase is configured and the user searches, refetch from server.
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    setSearchLoading(true);
    const t = setTimeout(async () => {
      try {
        const data = await carService.getCars(filters);
        if (active) setCars(data);
      } catch (e) {
        console.error('Search failed', e);
      } finally {
        if (active) setSearchLoading(false);
      }
    }, 400);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [filters]);

  const toggleFavorite = useCallback(
    async (carId) => {
      const exists = favorites.includes(carId);
      const car = cars.find((c) => c.id === carId);

      // Optimistic local update.
      setFavorites((prev) => (exists ? prev.filter((id) => id !== carId) : [...prev, carId]));

      if (isSupabaseConfigured && currentUser?.id) {
        try {
          if (exists) {
            await favoriteService.removeFavorite(currentUser.id, carId);
          } else {
            await favoriteService.addFavorite(currentUser.id, carId);
          }
        } catch (e) {
          // Revert on failure.
          setFavorites((prev) => (exists ? [...prev, carId] : prev.filter((id) => id !== carId)));
          addToast({ title: 'Could not update wishlist', message: e.message, type: 'error' });
          return;
        }
      }

      if (exists) {
        addToast({
          title: 'Removed from Saved',
          message: `${car?.brand} ${car?.model} removed from your wishlist.`,
          type: 'info'
        });
      } else {
        addToast({
          title: 'Saved to Wishlist',
          message: `${car?.brand} ${car?.model} added to your saved cars!`,
          type: 'success'
        });
      }
    },
    [favorites, cars, currentUser?.id, isSupabaseConfigured, addToast]
  );

  const isFavorite = useCallback((carId) => favorites.includes(carId), [favorites]);

  const getCarById = useCallback(
    (id) => cars.find((c) => c.id === id),
    [cars]
  );

  const addCar = useCallback(
    async (newCarData) => {
      if (isSupabaseConfigured) {
        try {
          const created = await carService.createCar({
            ...newCarData,
            ownerId: currentUser?.id
          });
          setCars((prev) => [created, ...prev]);
          addToast({
            title: 'Vehicle Listed Successfully!',
            message: `${created.brand} ${created.model} is now live and available for booking.`,
            type: 'success'
          });
          return created;
        } catch (e) {
          addToast({ title: 'Could not list vehicle', message: e.message, type: 'error' });
          return null;
        }
      }

      const newCar = {
        id: 'car-' + Date.now(),
        rating: 5.0,
        reviewCount: 0,
        tripCount: 0,
        featured: false,
        isSuperhost: false,
        instantBook: true,
        images: newCarData.images?.length
          ? newCarData.images
          : ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80'],
        host: {
          id: currentUser?.id || 'host-new',
          name: currentUser?.name || 'DriveShare Host',
          avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
          isSuperhost: false,
          joinDate: 'Joined Aug 2026',
          responseRate: '100%',
          responseTime: 'within 5 mins',
          rating: 5.0,
          totalTrips: 0
        },
        ...newCarData
      };
      setCars((prev) => [newCar, ...prev]);
      addToast({
        title: 'Vehicle Listed Successfully!',
        message: `${newCar.brand} ${newCar.model} is now live and available for booking.`,
        type: 'success'
      });
      return newCar;
    },
    [currentUser, isSupabaseConfigured, addToast]
  );

  const updateCar = useCallback(
    async (carId, updates) => {
      if (isSupabaseConfigured) {
        try {
          const updated = await carService.updateCar(carId, updates);
          setCars((prev) => prev.map((c) => (c.id === carId ? updated : c)));
          addToast({ title: 'Car Updated', message: 'Vehicle specifications and details have been saved.', type: 'success' });
          return updated;
        } catch (e) {
          addToast({ title: 'Could not update car', message: e.message, type: 'error' });
          return null;
        }
      }
      setCars((prev) => prev.map((c) => (c.id === carId ? { ...c, ...updates } : c)));
      addToast({ title: 'Car Updated', message: 'Vehicle specifications and details have been saved.', type: 'success' });
      return null;
    },
    [isSupabaseConfigured, addToast]
  );

  const deleteCar = useCallback(
    async (carId) => {
      const car = cars.find((c) => c.id === carId);
      if (isSupabaseConfigured) {
        try {
          await carService.deleteCar(carId);
          setCars((prev) => prev.filter((c) => c.id !== carId));
        } catch (e) {
          addToast({ title: 'Could not delete car', message: e.message, type: 'error' });
          return;
        }
      } else {
        setCars((prev) => prev.filter((c) => c.id !== carId));
      }
      addToast({
        title: 'Listing Removed',
        message: `${car?.brand} ${car?.model} was deleted from your fleet.`,
        type: 'warning'
      });
    },
    [cars, isSupabaseConfigured, addToast]
  );

  const resetFilters = () => {
    setFilters({
      city: 'All Cities',
      category: 'all',
      priceRange: [0, 50000],
      fuel: 'All',
      transmission: 'All',
      seats: 'All',
      minRating: 0,
      searchQuery: '',
      sortBy: 'recommended',
      instantBookOnly: false,
      superhostOnly: false
    });
  };

  // Client-side filtering/sort (identical to previous logic) works for both
  // server-hydrated and mock car arrays, preserving the exact UI behavior.
  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchTitle = (car.brand + ' ' + car.model).toLowerCase().includes(query);
        const matchLocation = car.location.toLowerCase().includes(query);
        const matchCategory = car.category.toLowerCase().includes(query);
        if (!matchTitle && !matchLocation && !matchCategory) return false;
      }
      if (filters.city !== 'All Cities' && car.location !== filters.city) return false;
      if (filters.category !== 'all' && car.category !== filters.category) return false;
      if (car.pricePerDay < filters.priceRange[0] || car.pricePerDay > filters.priceRange[1]) return false;
      if (filters.fuel !== 'All' && !car.fuel.toLowerCase().includes(filters.fuel.toLowerCase())) return false;
      if (filters.transmission !== 'All' && !car.transmission.toLowerCase().includes(filters.transmission.toLowerCase())) return false;
      if (filters.seats !== 'All') {
        const numSeats = parseInt(filters.seats, 10);
        if (filters.seats === '7+' && car.seats < 7) return false;
        if (filters.seats !== '7+' && car.seats !== numSeats) return false;
      }
      if (filters.minRating > 0 && car.rating < filters.minRating) return false;
      if (filters.instantBookOnly && !car.instantBook) return false;
      if (filters.superhostOnly && !car.isSuperhost) return false;
      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price_asc') return a.pricePerDay - b.pricePerDay;
      if (filters.sortBy === 'price_desc') return b.pricePerDay - a.pricePerDay;
      if (filters.sortBy === 'rating_desc') return b.rating - a.rating;
      if (filters.sortBy === 'newest') return (b.year || 0) - (a.year || 0);
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.rating - a.rating;
    });
  }, [cars, filters]);

  const savedCars = useMemo(() => {
    return cars.filter((c) => favorites.includes(c.id));
  }, [cars, favorites]);

  const value = {
    cars,
    filteredCars,
    savedCars,
    favorites,
    filters,
    setFilters,
    resetFilters,
    toggleFavorite,
    isFavorite,
    getCarById,
    addCar,
    updateCar,
    deleteCar,
    loading,
    searchLoading
  };

  return <CarContext.Provider value={value}>{children}</CarContext.Provider>;
}

export function useCars() {
  const context = useContext(CarContext);
  if (!context) {
    throw new Error('useCars must be used within a CarProvider');
  }
  return context;
}

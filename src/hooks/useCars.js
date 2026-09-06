import { useCallback, useEffect, useState } from 'react';
import * as carService from '../services/carService';
import { isSupabaseConfigured } from '../lib/supabase';

/**
 * React hook exposing Supabase-backed car operations.
 * When Supabase isn't configured, `enabled` is false so callers fall back to
 * mock data.
 */
export function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadCars = useCallback(async (filters) => {
    if (!isSupabaseConfigured) return [];
    setLoading(true);
    setError(null);
    try {
      const result = await carService.getCars(filters);
      setCars(result);
      return result;
    } catch (e) {
      setError(e);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCars();
  }, [loadCars]);

  const getCarById = useCallback(async (id) => {
    if (!isSupabaseConfigured) return null;
    return carService.getCarById(id);
  }, []);

  const getCarsByOwner = useCallback(async (ownerId) => {
    if (!isSupabaseConfigured) return [];
    return carService.getCarsByOwner(ownerId);
  }, []);

  const createCar = useCallback(async (data) => {
    if (!isSupabaseConfigured) return null;
    const car = await carService.createCar(data);
    setCars((prev) => [car, ...prev]);
    return car;
  }, []);

  const updateCar = useCallback(async (id, data) => {
    if (!isSupabaseConfigured) return null;
    const car = await carService.updateCar(id, data);
    setCars((prev) => prev.map((c) => (c.id === id ? car : c)));
    return car;
  }, []);

  const deleteCar = useCallback(async (id) => {
    if (!isSupabaseConfigured) return;
    await carService.deleteCar(id);
    setCars((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const uploadCarImage = useCallback(async (file, opts) => {
    if (!isSupabaseConfigured) return null;
    return carService.uploadCarImage(file, opts);
  }, []);

  const checkAvailability = useCallback(async (carId, s, e) => {
    if (!isSupabaseConfigured) return { available: true, conflicts: [] };
    return carService.checkAvailability(carId, s, e);
  }, []);

  return {
    cars,
    loading,
    error,
    loadCars,
    getCarById,
    getCarsByOwner,
    createCar,
    updateCar,
    deleteCar,
    uploadCarImage,
    checkAvailability
  };
}

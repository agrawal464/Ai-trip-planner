import React, { createContext, useState } from 'react';
import api from '../utils/api';
import { saveTripOffline } from '../utils/offlineStorage';

export const TripContext = createContext();

export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState([]);
  const [currentTrip, setCurrentTrip] = useState(null);

  const fetchTrips = async () => {
    try {
      const res = await api.get('/trips');
      setTrips(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getTrip = async (id) => {
    try {
      const res = await api.get(`/trips/${id}`);
      setCurrentTrip(res.data);
      saveTripOffline(res.data);
      return res.data;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const updateTrip = async (id, data) => {
    try {
      const res = await api.put(`/trips/${id}`, data);
      setCurrentTrip(res.data);
      saveTripOffline(res.data);
      return res.data;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  return (
    <TripContext.Provider value={{ trips, currentTrip, setCurrentTrip, fetchTrips, getTrip, updateTrip }}>
      {children}
    </TripContext.Provider>
  );
};

export const saveTripOffline = (trip) => {
  if (!trip || !trip._id) return;
  
  const savedTrips = JSON.parse(localStorage.getItem('offlineTrips') || '[]');
  
  const existingIndex = savedTrips.findIndex(t => t._id === trip._id);
  if (existingIndex >= 0) {
    savedTrips[existingIndex] = trip;
  } else {
    savedTrips.unshift(trip);
  }
  
  // Keep only the last 3 trips
  if (savedTrips.length > 3) {
    savedTrips.pop();
  }
  
  localStorage.setItem('offlineTrips', JSON.stringify(savedTrips));
};

export const getOfflineTrips = () => {
  return JSON.parse(localStorage.getItem('offlineTrips') || '[]');
};

export const getOfflineTrip = (id) => {
  const trips = getOfflineTrips();
  return trips.find(t => t._id === id);
};

import React from 'react';

// Using a simplified Google Maps embed for this iteration.
// In a full production app with VITE_GOOGLE_MAPS_API_KEY, use @react-google-maps/api.
const MapView = ({ query }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''; // Needs actual key for full functionality
  const mapUrl = `https://www.google.com/maps/embed/v1/place?q=${encodeURIComponent(query)}&key=${apiKey}`;

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100 flex flex-col items-center justify-center text-gray-400">
      {apiKey ? (
         <iframe
          title="Map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={mapUrl}
        ></iframe>
      ) : (
         <div className="text-center p-6">
            <p className="mb-2">Google Maps Embed</p>
            <p className="text-xs">Provide VITE_GOOGLE_MAPS_API_KEY in .env to render map for: {query}</p>
         </div>
      )}
    </div>
  );
};

export default MapView;

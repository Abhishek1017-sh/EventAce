import React from 'react';
import { MapPin, Navigation, Phone, ExternalLink } from 'lucide-react';

const VenueInfo = ({ venue, event, isDarkMode }) => {
  const themeClasses = {
    card: isDarkMode
      ? "bg-gray-900/40 backdrop-blur-sm border border-gray-700"
      : "bg-white/80 backdrop-blur-sm border border-gray-200",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    button: isDarkMode
      ? "bg-indigo-600 hover:bg-indigo-700"
      : "bg-indigo-600 hover:bg-indigo-700",
  };

  // Handle different venue formats
  const getVenueDetails = () => {
    if (typeof venue === 'string') {
      return { address: venue };
    }
    return venue || {};
  };

  const venueDetails = getVenueDetails();

  const getGoogleMapsUrl = () => {
    const address = venueDetails.address || event?.venue || '';
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  };

  if (!venue && !event?.venue) {
    return (
      <div className={`rounded-xl p-6 ${themeClasses.card}`}>
        <h2 className={`text-2xl font-bold mb-4 ${themeClasses.text}`}>Venue Information</h2>
        <p className={themeClasses.textMuted}>Venue details will be announced soon.</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl p-6 ${themeClasses.card}`}>
      <h2 className={`text-2xl font-bold mb-6 ${themeClasses.text}`}>Venue Information</h2>
      
      <div className="space-y-6">
        {/* Location Details */}
        <div className="flex items-start gap-3">
          <MapPin className={`w-6 h-6 mt-1 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
          <div className="flex-1">
            <h3 className={`font-semibold mb-1 ${themeClasses.text}`}>Location</h3>
            <p className={themeClasses.textSecondary}>
              {venueDetails.address || event?.venue}
            </p>
            {venueDetails.building && (
              <p className={themeClasses.textSecondary}>
                Building: {venueDetails.building}
              </p>
            )}
            {venueDetails.room && (
              <p className={themeClasses.textSecondary}>
                Room: {venueDetails.room}
              </p>
            )}
          </div>
        </div>

        {/* Event Mode Badge */}
        {event?.mode && (
          <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
            <p className={`text-sm ${themeClasses.textMuted} mb-1`}>Event Mode</p>
            <p className={`font-semibold ${themeClasses.text} capitalize`}>{event.mode}</p>
          </div>
        )}

        {/* Google Maps Integration */}
        {event?.mode !== 'online' && (
          <>
            <div className={`w-full h-64 rounded-lg overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(venueDetails.address || event?.venue || '')}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <a
              href={getGoogleMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full ${themeClasses.button} text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-colors`}
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>
          </>
        )}

        {/* Online Event Link */}
        {event?.mode === 'online' && event?.website && (
          <a
            href={event.website}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full ${themeClasses.button} text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-colors`}
          >
            <ExternalLink className="w-5 h-5" />
            Join Online Event
          </a>
        )}
      </div>
    </div>
  );
};

export default VenueInfo;

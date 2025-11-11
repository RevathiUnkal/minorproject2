import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, DirectionsService, DirectionsRenderer } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px'
};

const MapDirections = ({ userLocation, hospitalLocation, showDirections }) => {
  const [directions, setDirections] = useState(null);
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 0, lng: 0 }); // Default center, will be updated to user location

  const directionsCallback = (response) => {
    if (response !== null) {
      if (response.status === 'OK') {
        setDirectionsResponse(response);
      }
    }
  };

  useEffect(() => {
    if (userLocation) {
      setMapCenter({
        lat: userLocation.latitude,
        lng: userLocation.longitude
      });
    } else {
      // If no user location, center on hospital location
      if (hospitalLocation) {
        setMapCenter({
          lat: hospitalLocation.lat,
          lng: hospitalLocation.lng
        });
      }
    }
  }, [userLocation, hospitalLocation]);

  useEffect(() => {
    if (showDirections && userLocation && hospitalLocation) {
      setDirections({
        origin: { lat: userLocation.latitude, lng: userLocation.longitude },
        destination: { lat: hospitalLocation.lat, lng: hospitalLocation.lng },
        travelMode: 'DRIVING'
      });
    }
  }, [showDirections, userLocation, hospitalLocation]);

  return (
    <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY || "YOUR_API_KEY_HERE"}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={mapCenter}
        zoom={13}
      >
        {userLocation && (
          <Marker
            position={{ lat: userLocation.latitude, lng: userLocation.longitude }}
            label="You"
          />
        )}

        {hospitalLocation && (
          <Marker
            position={{ lat: hospitalLocation.lat, lng: hospitalLocation.lng }}
            label="Hospital"
          />
        )}

        {directions && (
          <DirectionsService
            options={directions}
            callback={directionsCallback}
          />
        )}

        {directionsResponse && (
          <DirectionsRenderer
            options={{
              directions: directionsResponse
            }}
          />
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapDirections;

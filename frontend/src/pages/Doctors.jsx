import React, { useEffect, useState } from "react";
import axios from "axios";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [visibleDoctorId, setVisibleDoctorId] = useState(null);
  const [bookingData, setBookingData] = useState({
    userName: "",
    userEmail: "",
    message: "",
  });
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const requestUserLocation = () => {
    console.log("Requesting user location...");

    if (navigator.geolocation) {
      console.log("Geolocation is supported, requesting position...");

      // Force prompt for location permission by clearing cached permission state
      navigator.permissions.query({ name: 'geolocation' }).then(function(permissionStatus) {
        if (permissionStatus.state === 'granted') {
          console.log('Permission already granted, clearing cached position to force prompt');
          // There is no direct way to clear cached position, so we simulate by requesting with maximumAge=0
          navigator.geolocation.getCurrentPosition(
            (position) => {
              console.log("Location obtained successfully:", position.coords);
              const { latitude, longitude } = position.coords;
              setLocation({ latitude, longitude });
              fetchNearbyData(latitude, longitude);
            },
            (err) => {
              handleGeolocationError(err);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
          );
        } else if (permissionStatus.state === 'prompt') {
          console.log('Permission prompt state, requesting location');
          navigator.geolocation.getCurrentPosition(
            (position) => {
              console.log("Location obtained successfully:", position.coords);
              const { latitude, longitude } = position.coords;
              setLocation({ latitude, longitude });
              fetchNearbyData(latitude, longitude);
            },
            (err) => {
              handleGeolocationError(err);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
          );
        } else {
          console.log('Permission denied');
          setError("Location access denied. Please enable location permissions and try again.");
          setLoading(false);
        }
      });
    } else {
      console.error("Geolocation not supported");
      setError("Geolocation is not supported by this browser. Please use a modern browser.");
      setLoading(false);
    }
  };

  const handleGeolocationError = (err) => {
    console.error("Geolocation error:", err);
    let errorMessage = "Unable to retrieve your location.";

    switch(err.code) {
      case err.PERMISSION_DENIED:
        errorMessage = "Location access denied. Please enable location permissions in your browser settings and try again.";
        break;
      case err.POSITION_UNAVAILABLE:
        errorMessage = "Location information is unavailable. Please check your device settings.";
        break;
      case err.TIMEOUT:
        errorMessage = "Location request timed out. Please try again.";
        break;
      default:
        errorMessage = "An unknown error occurred while retrieving your location.";
        break;
    }

    setError(errorMessage);
    setLoading(false);
  };

  useEffect(() => {
    // Do not request location on mount
    setLoading(false);
  }, []);

  const handleFindDoctors = () => {
    console.log("Find a Doctor button clicked");
    setLoading(true);
    setError(null);
    setDoctors([]);
    setHospitals([]);
    setLocation(null); // Clear previous location
    requestUserLocation();
  };



  const fetchNearbyData = async (latitude, longitude) => {
    try {
      const [doctorsResponse, hospitalsResponse] = await Promise.all([
        axios.get("/api/doctors/city-cardiologists", {
          params: { latitude, longitude },
        }),
        axios.get("/api/hospitals/city-hospitals", {
          params: { latitude, longitude },
        }),
      ]);

      // Handle the new response format for doctors
      if (doctorsResponse.data.doctors) {
        setDoctors(doctorsResponse.data.doctors);
        // Update location display to show city instead of coordinates
        setLocation({ latitude, longitude, city: doctorsResponse.data.userCity });
      } else {
        setDoctors(doctorsResponse.data);
        setLocation({ latitude, longitude });
      }

      // Handle the new response format for hospitals
      if (hospitalsResponse.data.hospitals) {
        setHospitals(hospitalsResponse.data.hospitals);
        // Update location display to show city if not already set
        if (!location?.city && hospitalsResponse.data.userCity) {
          setLocation({ latitude, longitude, city: hospitalsResponse.data.userCity });
        }
      } else {
        setHospitals(hospitalsResponse.data);
      }
    } catch (error) {
      console.error("Error fetching nearby data:", error);
      setError("Failed to fetch nearby doctors and hospitals.");
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (id) => {
    setVisibleDoctorId(id === visibleDoctorId ? null : id);
    setBookingData({ userName: "", userEmail: "", message: "" }); // reset form
  };

  const handleBookingSubmit = async (e, doctorId) => {
    e.preventDefault();
    try {
      await axios.post("/api/bookings", {
        doctorId,
        ...bookingData,
      });
      alert("Appointment booked successfully!");
      setVisibleDoctorId(null);
    } catch (err) {
      console.error("Error booking appointment:", err);
      alert("Error booking appointment");
    }
  };

  const handleGetDirections = (hospital) => {
    if (location) {
      // Open Google Maps with directions from user location to hospital
      const origin = `${location.latitude},${location.longitude}`;
      const destination = encodeURIComponent(hospital.address);
      const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
      console.log('Opening Google Maps URL:', googleMapsUrl);
      window.open(googleMapsUrl, '_blank');
    } else {
      alert('Please allow location access first to get directions.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-xl">Finding nearby doctors and hospitals...</p>
          <p className="text-gray-600 mt-2">Please allow location access when prompted</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
        <div className="text-center">
          <p className="text-xl text-red-600 mb-4">{error}</p>
          <button
            onClick={handleFindDoctors}
            className="px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-red-600">Find Nearby Doctors and Hospitals</h2>

      <div className="text-center mb-6">
        <button
          onClick={handleFindDoctors}
          disabled={loading}
          className={`px-6 py-3 rounded font-semibold transition-colors mb-4 ${
            loading
              ? "bg-gray-400 text-gray-600 cursor-not-allowed"
              : "bg-purple-600 text-white hover:bg-purple-700"
          }`}
        >
          {loading ? "Finding nearby doctors..." : "Find a Doctor"}
        </button>
      </div>

      {location && (
        <p className="text-center mb-4 text-gray-600">
          {location.city
            ? `Showing cardiologists in ${location.city} and nearby hospitals`
            : `Showing doctors and hospitals near your location (${location.latitude.toFixed(2)}, ${location.longitude.toFixed(2)})`
          }
        </p>
      )}

      {/* Hospitals Section */}
      <h3 className="text-2xl font-semibold mb-4 text-blue-600">Nearby Hospitals</h3>
      {hospitals.length === 0 && !loading && (
        <div className="text-center mb-6">
          <p className="text-gray-600 mb-4">No hospitals found in your area.</p>
          <button
            onClick={handleFindDoctors}
            className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Search Again
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {hospitals.map((hospital) => (
          <div key={hospital._id} className="bg-white shadow-lg rounded-xl p-6">
            <h4 className="text-xl font-semibold">{hospital.name}</h4>
            <p className="text-gray-600">{hospital.address}</p>
            <p className="text-gray-500">Phone: {hospital.phone || 'N/A'}</p>
            <p className="text-gray-500">Email: {hospital.email || 'N/A'}</p>
            <p className="text-gray-500">Specialties: {hospital.specialties?.join(', ') || 'N/A'}</p>
            <p className="text-gray-500">Rating: {hospital.rating || 'N/A'} / 5</p>
            <button
              onClick={() => handleGetDirections(hospital)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Get Directions
            </button>
          </div>
        ))}
      </div>



      {/* Doctors Section */}
      <h3 className="text-2xl font-semibold mb-4 text-green-600">Nearby Cardiologists</h3>
      {doctors.length === 0 && !loading && (
        <div className="text-center mb-6">
          <p className="text-gray-600 mb-4">No cardiologists found in your area.</p>
          <button
            onClick={handleFindDoctors}
            className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Search Again
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <div key={doctor._id} className="bg-white shadow-lg rounded-xl p-6">
            <h4 className="text-xl font-semibold">{doctor.name}</h4>
            <p className="text-gray-600">{doctor.specialty}</p>
            <p className="text-gray-500">Hospital: {doctor.hospital}</p>
            <p className="text-gray-500">Phone: {doctor.phone || 'N/A'}</p>
            <p className="text-gray-500">Email: {doctor.email || 'N/A'}</p>

            <button
              onClick={() => handleBookNow(doctor._id)}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              {visibleDoctorId === doctor._id ? "Cancel" : "Book Now"}
            </button>

            {visibleDoctorId === doctor._id && (
              <form
                className="mt-4 space-y-2"
                onSubmit={(e) => handleBookingSubmit(e, doctor._id)}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-3 py-2 border rounded"
                  value={bookingData.userName}
                  onChange={(e) =>
                    setBookingData({ ...bookingData, userName: e.target.value })
                  }
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-3 py-2 border rounded"
                  value={bookingData.userEmail}
                  onChange={(e) =>
                    setBookingData({ ...bookingData, userEmail: e.target.value })
                  }
                  required
                />
                <textarea
                  placeholder="Message (optional)"
                  className="w-full px-3 py-2 border rounded"
                  value={bookingData.message}
                  onChange={(e) =>
                    setBookingData({ ...bookingData, message: e.target.value })
                  }
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                >
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;

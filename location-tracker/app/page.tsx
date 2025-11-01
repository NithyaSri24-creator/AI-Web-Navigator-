"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
});

export interface LocationData {
  id: string;
  latitude: number;
  longitude: number;
  timestamp: number;
  accuracy?: number;
}

export default function Home() {
  const [locations, setLocations] = useState<LocationData[]>([]);
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [error, setError] = useState<string>("");
  const [permissionStatus, setPermissionStatus] = useState<string>("prompt");

  useEffect(() => {
    const savedLocations = localStorage.getItem("locationHistory");
    if (savedLocations) {
      setLocations(JSON.parse(savedLocations));
    }

    if ("permissions" in navigator) {
      navigator.permissions.query({ name: "geolocation" }).then((result) => {
        setPermissionStatus(result.state);
        result.addEventListener("change", () => {
          setPermissionStatus(result.state);
        });
      });
    }
  }, []);

  useEffect(() => {
    if (locations.length > 0) {
      localStorage.setItem("locationHistory", JSON.stringify(locations));
    }
  }, [locations]);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation: LocationData = {
          id: Date.now().toString(),
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timestamp: Date.now(),
          accuracy: position.coords.accuracy,
        };
        setCurrentLocation(newLocation);
        setLocations((prev) => [newLocation, ...prev]);
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError("Location permission denied. Please enable location access.");
            break;
          case error.POSITION_UNAVAILABLE:
            setError("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            setError("Location request timed out.");
            break;
          default:
            setError("An unknown error occurred.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const startTracking = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setIsTracking(true);
    setError("");
    getCurrentLocation();
  };

  const stopTracking = () => {
    setIsTracking(false);
  };

  const clearHistory = () => {
    setLocations([]);
    setCurrentLocation(null);
    localStorage.removeItem("locationHistory");
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Location Tracker</h1>
          <p className="text-blue-100 mt-1">Track and monitor your location in real-time</p>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className="lg:w-2/3 h-64 lg:h-auto relative">
          <MapComponent locations={locations} currentLocation={currentLocation} />
        </div>

        <div className="lg:w-1/3 flex flex-col bg-white shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Controls</h2>
            
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {permissionStatus === "denied" && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800 text-sm">
                  Location access is blocked. Please enable it in your browser settings.
                </p>
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={getCurrentLocation}
                disabled={isTracking}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 shadow-sm"
              >
                Get Current Location
              </button>

              {!isTracking ? (
                <button
                  onClick={startTracking}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 shadow-sm"
                >
                  Start Tracking
                </button>
              ) : (
                <button
                  onClick={stopTracking}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 shadow-sm"
                >
                  Stop Tracking
                </button>
              )}

              <button
                onClick={clearHistory}
                disabled={locations.length === 0}
                className="w-full bg-gray-600 hover:bg-gray-700 disabled:bg-gray-300 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 shadow-sm"
              >
                Clear History
              </button>
            </div>

            {currentLocation && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-gray-800 mb-2">Current Location</h3>
                <div className="text-sm text-gray-700 space-y-1">
                  <p><span className="font-medium">Latitude:</span> {currentLocation.latitude.toFixed(6)}</p>
                  <p><span className="font-medium">Longitude:</span> {currentLocation.longitude.toFixed(6)}</p>
                  {currentLocation.accuracy && (
                    <p><span className="font-medium">Accuracy:</span> ±{currentLocation.accuracy.toFixed(0)}m</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Location History ({locations.length})
            </h2>
            
            {locations.length === 0 ? (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="mt-2 text-gray-500">No locations tracked yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {locations.map((location) => (
                  <div
                    key={location.id}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors duration-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center">
                        <svg className="h-5 w-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-xs text-gray-500">{formatDate(location.timestamp)}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p><span className="font-medium">Lat:</span> {location.latitude.toFixed(6)}</p>
                      <p><span className="font-medium">Lng:</span> {location.longitude.toFixed(6)}</p>
                      {location.accuracy && (
                        <p className="text-xs text-gray-500">Accuracy: ±{location.accuracy.toFixed(0)}m</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

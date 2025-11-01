"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import type { LocationData } from "@/app/page";

interface MapComponentProps {
  locations: LocationData[];
  currentLocation: LocationData | null;
}

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const currentLocationIcon = new L.Icon({
  iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ef4444'%3E%3Cpath d='M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z'/%3E%3C/svg%3E",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [1, -34],
});

function MapUpdater({ locations, currentLocation }: MapComponentProps) {
  const map = useMap();

  useEffect(() => {
    if (currentLocation) {
      map.setView([currentLocation.latitude, currentLocation.longitude], 13);
    } else if (locations.length > 0) {
      const bounds = L.latLngBounds(
        locations.map((loc) => [loc.latitude, loc.longitude])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [currentLocation, locations, map]);

  return null;
}

export default function MapComponent({ locations, currentLocation }: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null);

  const defaultCenter: [number, number] = [40.7128, -74.0060];
  const defaultZoom = 13;

  const center: [number, number] = currentLocation
    ? [currentLocation.latitude, currentLocation.longitude]
    : locations.length > 0
    ? [locations[0].latitude, locations[0].longitude]
    : defaultCenter;

  const pathCoordinates: [number, number][] = locations
    .slice()
    .reverse()
    .map((loc) => [loc.latitude, loc.longitude]);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <MapContainer
      center={center}
      zoom={defaultZoom}
      className="h-full w-full"
      ref={mapRef}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapUpdater locations={locations} currentLocation={currentLocation} />

      {pathCoordinates.length > 1 && (
        <Polyline
          positions={pathCoordinates}
          color="#3b82f6"
          weight={3}
          opacity={0.7}
        />
      )}

      {locations.map((location, index) => {
        const isCurrentLocation = currentLocation?.id === location.id;
        return (
          <Marker
            key={location.id}
            position={[location.latitude, location.longitude]}
            icon={isCurrentLocation ? currentLocationIcon : customIcon}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-semibold mb-1">
                  {isCurrentLocation ? "Current Location" : `Location ${locations.length - index}`}
                </p>
                <p><strong>Lat:</strong> {location.latitude.toFixed(6)}</p>
                <p><strong>Lng:</strong> {location.longitude.toFixed(6)}</p>
                {location.accuracy && (
                  <p><strong>Accuracy:</strong> ±{location.accuracy.toFixed(0)}m</p>
                )}
                <p className="text-xs text-gray-600 mt-1">{formatDate(location.timestamp)}</p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

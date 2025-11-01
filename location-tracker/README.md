# Location Tracker

A modern, responsive web application for tracking and monitoring location in real-time using Next.js, TypeScript, and Leaflet.

## Features

- 📍 **Real-time Location Tracking**: Get your current location with high accuracy
- 🗺️ **Interactive Map**: Visualize your location history on an interactive map with OpenStreetMap
- 📊 **Location History**: View and manage all tracked locations with timestamps
- 🎯 **High Accuracy**: Uses GPS for precise location tracking with accuracy indicators
- 💾 **Persistent Storage**: Location history saved in browser localStorage
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- 🔒 **Privacy-Focused**: All data stored locally in your browser - no server required
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🗺️ **Path Visualization**: See your movement path drawn on the map

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Modern web browser with geolocation support (Chrome, Firefox, Safari, Edge)

### Installation

1. Navigate to the project directory:
```bash
cd location-tracker
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Usage

### Getting Your Location

1. **Get Current Location**: Click the "Get Current Location" button to capture your current position once
2. **Start Tracking**: Click "Start Tracking" to begin continuous location monitoring
3. **Stop Tracking**: Click "Stop Tracking" to pause location monitoring
4. **View History**: All tracked locations appear in the sidebar and as markers on the map
5. **Clear History**: Remove all saved locations with the "Clear History" button

### Understanding the Interface

- **Blue Markers**: Previous locations in your history
- **Red Marker**: Your current/most recent location
- **Blue Line**: Path connecting your locations in chronological order
- **Accuracy Circle**: Shows the accuracy radius of each location reading

### Location Information

Each tracked location includes:
- Latitude and longitude coordinates (6 decimal places)
- Timestamp of when the location was captured
- Accuracy measurement in meters
- Visual marker on the interactive map

## Technologies Used

- **Next.js 15**: React framework for production with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework for modern styling
- **Leaflet**: Open-source interactive map library
- **React-Leaflet**: React components for Leaflet maps
- **Geolocation API**: Browser API for location tracking
- **LocalStorage API**: Browser storage for persistent data

## Browser Permissions

The app requires location permission to function:

1. When you first click "Get Current Location" or "Start Tracking", your browser will prompt for permission
2. Click "Allow" to enable location tracking
3. If you accidentally deny permission, you can re-enable it in your browser settings:
   - **Chrome**: Settings → Privacy and security → Site settings → Location
   - **Firefox**: Settings → Privacy & Security → Permissions → Location
   - **Safari**: Preferences → Websites → Location

## Privacy & Security

- All location data is stored locally in your browser's localStorage
- No data is sent to any server
- No tracking or analytics
- You can clear all data at any time with the "Clear History" button
- Location data is only accessible from your browser on your device

## Troubleshooting

### Location not working?
- Ensure location services are enabled on your device
- Check that your browser has permission to access location
- Try using HTTPS (required by most browsers for geolocation)
- Some browsers block geolocation on localhost - try 127.0.0.1 instead

### Map not loading?
- Check your internet connection (map tiles are loaded from OpenStreetMap)
- Ensure JavaScript is enabled in your browser
- Try refreshing the page

## Project Structure

```
location-tracker/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main page with location tracking logic
├── components/
│   └── MapComponent.tsx      # Interactive map component
├── public/                   # Static assets
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## Future Enhancements

Potential features for future versions:
- Export location history as GPX/KML files
- Share location with others via URL
- Distance and speed calculations
- Location-based notes and photos
- Offline map support
- Multiple tracking sessions
- Heat map visualization

## License

MIT

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

# Weather Application

A simple, responsive weather application that fetches and displays real-time weather data for major cities around the world.

## Features

- **City Selection**: Choose from six major cities (New York, Los Angeles, Chicago, Paris, Tokyo, London)
- **Real-time Data**: Fetches current weather information from the freeCodeCamp Weather API
- **Comprehensive Details**: Displays temperature, humidity, wind speed, and more
- **Error Handling**: Graceful error management with user-friendly alerts
- **Responsive Design**: Clean, modern UI with smooth animations

## Installation

1. Clone or download this repository
2. Ensure all three files are in the same directory:
   - `index.html`
   - `styles.css`
   - `script.js`
3. Open `index.html` in your web browser

No build process or dependencies required.

## Usage

1. Select a city from the dropdown menu
2. Click the "Get Weather" button
3. View the weather information displayed on screen

## Technical Details

### API Integration
The application uses the freeCodeCamp Weather Proxy API:
```
https://weather-proxy.freecodecamp.rocks/api/city/<CITY>
```

### Data Displayed
- Weather icon and condition
- Current temperature (°C)
- Feels-like temperature (°C)
- Humidity percentage
- Wind speed (m/s)
- Wind gust speed (m/s)
- Location name

### Error Handling
- Network errors are logged to console
- Failed requests trigger user alerts
- Undefined values display as "N/A"

## File Structure

```
weather-app/
├── index.html      # Main HTML structure
├── styles.css      # Styling and layout
├── script.js       # Application logic and API calls
└── README.md       # Documentation
```

## Browser Compatibility

Works on all modern browsers that support:
- ES6+ JavaScript (async/await, optional chaining)
- CSS Grid and Flexbox
- Fetch API

## License

Free to use for educational purposes.
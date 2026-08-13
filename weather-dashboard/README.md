# Weather Dashboard

A beautiful, responsive weather dashboard that fetches real-time weather data using the OpenWeatherMap API.

## Features

✨ **Current Weather Display**
- Real-time temperature and weather conditions
- "Feels like" temperature
- Humidity and pressure readings
- Wind speed and visibility
- Weather icons and descriptions

📅 **5-Day Forecast**
- Daily weather predictions
- Temperature highs and lows
- Weather condition icons

🎨 **Modern UI**
- Responsive design for all devices
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Intuitive user interface

🔍 **Easy Search**
- Search weather by city name
- Autocomplete suggestions
- Error handling with user-friendly messages

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An OpenWeatherMap API key (free tier available)

### Installation

1. **Get an API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key from your dashboard

2. **Update the API Key**
   - Open `script.js`
   - Replace `'demo'` with your actual API key on line 3:
   ```javascript
   const API_KEY = 'YOUR_API_KEY_HERE';
   ```

3. **Open the Application**
   - Open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   ```
   - Visit `http://localhost:8000` (or your server port)

## Usage

1. **Search for a City**
   - Enter a city name in the search box
   - Click "Search" or press Enter
   - View current weather and forecast data

2. **View Weather Details**
   - Current temperature and conditions
   - Detailed weather metrics (humidity, pressure, wind, etc.)
   - 5-day weather forecast

## API Information

This project uses the **OpenWeatherMap API** with the following endpoints:

- **Geocoding API**: Convert city names to coordinates
- **Current Weather API**: Get real-time weather data
- **Forecast API**: Get 5-day weather predictions

### Free Tier Limits
- 1,000 API calls per day
- 60 calls per minute

For more information, visit [OpenWeatherMap API Documentation](https://openweathermap.org/api)

## Project Structure

```
weather-dashboard/
├── index.html          # HTML structure
├── styles.css          # Styling and responsive design
├── script.js           # JavaScript logic and API calls
└── README.md          # Documentation
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Async/await, fetch API
- **OpenWeatherMap API**: Real-time weather data

## Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers

## Tips & Tricks

💡 **Search Suggestions**
- Use full city names for best results
- Add country codes (e.g., "London, UK") for cities with common names
- Popular cities work without country specification

💡 **API Optimization**
- Free tier has rate limits
- Consider caching results for frequently searched cities
- Implement local storage to remember recent searches

## Troubleshooting

**"City not found" error**
- Check spelling of city name
- Try using a different city name format
- Ensure API key is correctly set

**No data displayed**
- Verify your API key is valid
- Check browser console for errors (F12)
- Ensure you're not exceeding API rate limits

**Slow loading**
- Check your internet connection
- Verify OpenWeatherMap API status
- Consider geographic proximity to API servers

## Future Enhancements

- [ ] Weather alerts and warnings
- [ ] Historical weather data
- [ ] Multiple city comparisons
- [ ] Weather maps and radar
- [ ] Local storage for favorite cities
- [ ] Dark/light theme toggle
- [ ] Unit conversion (°C/°F, km/h/mph)
- [ ] Air quality index
- [ ] Sunrise/sunset times
- [ ] PWA (Progressive Web App) support

## License

This project is open source and available under the MIT License.

## Credits

Developed by Pritesh Raut | Weather data by [OpenWeatherMap](https://openweathermap.org/)

## Support

If you encounter any issues or have suggestions, please open an issue on GitHub.

---

**Enjoy using the Weather Dashboard! 🌦️**
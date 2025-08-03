(function($) {

	// API key for OpenWeatherMap (replace with your own key)
	// For demo purposes, we'll use a placeholder
	const API_KEY = '26639cda3c05c1fec5381c265c6ca83a';
	const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

	// DOM ready
	$(document).ready(function() {
		
		// Form submission handler
		$('#weather-form').on('submit', function(e) {
			e.preventDefault();
			const location = $('#location-input').val().trim();
			
			if (location) {
				getWeatherData(location);
			} else {
				showError('Please enter a location');
			}
		});
		
		// Current location button handler
		$('#current-location-btn').on('click', function() {
			if (navigator.geolocation) {
				navigator.geolocation.getCurrentPosition(
					function(position) {
						const lat = position.coords.latitude;
						const lon = position.coords.longitude;
						getWeatherDataByCoords(lat, lon);
					},
					function(error) {
						showError('Unable to get your location: ' + error.message);
					}
				);
			} else {
				showError('Geolocation is not supported by this browser.');
			}
		});
		
		// Function to get weather data by location name
		function getWeatherData(location) {
			showLoading();
			
			$.ajax({
				url: API_URL,
				data: {
					q: location,
					appid: API_KEY,
					units: 'metric'
				},
				success: function(data) {
					console.log('API response:', data);
					displayWeatherData(data);
				},
				error: function(xhr, status, error) {
					showError('Failed to fetch weather data: ' + error);
				}
			});
		}
		
		// Function to get weather data by coordinates
		function getWeatherDataByCoords(lat, lon) {
			showLoading();
			
			$.ajax({
				url: API_URL,
				data: {
					lat: lat,
					lon: lon,
					appid: API_KEY,
					units: 'metric'
				},
				success: function(data) {
					console.log('API response (coords):', data);
					displayWeatherData(data);
				},
				error: function(xhr, status, error) {
					showError('Failed to fetch weather data: ' + error);
				}
			});
		}
		
		// Function to display weather data
		function displayWeatherData(data) {
			console.log('Displaying weather data:', data);
			const weatherInfo = $('#weather-info');
			
			// Convert temperature to Fahrenheit for display
			const tempC = data.main.temp;
			const tempF = (tempC * 9/5) + 32;
			
			const html = `
				<div class="weather-header">
					<h3>${data.name}${data.sys.country ? ', ' + data.sys.country : ''}</h3>
					<div class="weather-icon">
						<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${data.weather[0].description}">
					</div>
					<div class="temperature">
						<span class="temp-value">${Math.round(tempC)}°C</span>
						<span class="temp-value-f">${Math.round(tempF)}°F</span>
					</div>
					<div class="weather-description">
						${data.weather[0].main} (${data.weather[0].description})
					</div>
				</div>
				<div class="weather-details">
					<div class="detail-item">
						<span class="detail-label">Feels Like:</span>
						<span class="detail-value">${Math.round(data.main.feels_like)}°C</span>
					</div>
					<div class="detail-item">
						<span class="detail-label">Humidity:</span>
						<span class="detail-value">${data.main.humidity}%</span>
					</div>
					<div class="detail-item">
						<span class="detail-label">Wind Speed:</span>
						<span class="detail-value">${data.wind.speed} m/s</span>
					</div>
					<div class="detail-item">
						<span class="detail-label">Pressure:</span>
						<span class="detail-value">${data.main.pressure} hPa</span>
					</div>
					<div class="detail-item">
						<span class="detail-label">Min Temp:</span>
						<span class="detail-value">${Math.round(data.main.temp_min)}°C</span>
					</div>
					<div class="detail-item">
						<span class="detail-label">Max Temp:</span>
						<span class="detail-value">${Math.round(data.main.temp_max)}°C</span>
					</div>
				</div>
			`;
			
			weatherInfo.html(html);
		}
		
		// Function to show loading state
		function showLoading() {
			$('#weather-info').html('<div class="loading">Loading weather data...</div>');
		}
		
		// Function to show error message
		function showError(message) {
			$('#weather-info').html(`<div class="error">Error: ${message}</div>`);
		}
	});

})(jQuery);

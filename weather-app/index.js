
const getWeatherData = async (latitude, longitude) => {
    const params = new URLSearchParams({
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity,weather_code,wind_speed_10m',
        daily: 'temperature_2m,relative_humidity,weather_code,wind_speed_10m',
        hourly: 'temperature_2m,relative_humidity,weather_code,wind_speed_10m',
        temperature_unit: 'fahrenheit',
        wind_speed_unit:'mph',
        timezone:'auto',
    });

    const baseURL = `https://api.open-meteo.com/v1/${params}`;

    try {
        const response = await fetch(baseURL);
        if (!response) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        } else {
            const data = await response.json();
            console.log(data);
            console.log('Current (°F):', data.current.temperature_2m);
            console.log('Wind (mph):', data.current.wind_speed_10m);
            console.log('Today high/low:', data.daily.temperature_2m_max[0], data.daily.temperature_2m_min[0]);
            return data;
        }
    } catch (error) {
        console.log('Failed to fetched data:', error);
    } 
}

getWeatherData();
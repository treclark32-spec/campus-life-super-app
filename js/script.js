
// Wait until the webpage is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Helper function to update webpage text
    function updateText(id, message) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = message;
        }
    }

    // Homepage welcome button
    const welcomeButton = document.getElementById("welcomeButton");

    if (welcomeButton) {
        welcomeButton.addEventListener("click", function () {
            updateText(
                "welcomeMessage",
                "Welcome to LaGrange College! Make today a great day!"
            );
        });
    }

    // Campus events button
    const eventButton = document.getElementById("eventButton");

    if (eventButton) {
        eventButton.addEventListener("click", function () {
            updateText(
                "eventMessage",
                "Thanks for your interest in campus activities!"
            );
        });
    }

    // Convert weather codes into descriptions
    function getWeatherDescription(code) {

        if (code === 0) return "Clear skies";
        if (code === 1) return "Mostly clear";
        if (code === 2) return "Partly cloudy";
        if (code === 3) return "Cloudy";
        if (code === 45 || code === 48) return "Foggy";
        if (code >= 51 && code <= 55) return "Drizzle";
        if (code >= 56 && code <= 57) return "Freezing drizzle";
        if (code >= 61 && code <= 65) return "Rain";
        if (code >= 66 && code <= 67) return "Freezing rain";
        if (code >= 71 && code <= 77) return "Snow";
        if (code >= 80 && code <= 82) return "Rain showers";
        if (code >= 85 && code <= 86) return "Snow showers";
        if (code >= 95 && code <= 99) return "Thunderstorms";

        return "Current weather conditions";
    }

    // Weather API button
    const weatherButton = document.getElementById("weatherButton");

    if (weatherButton) {

        weatherButton.addEventListener("click", async function () {

            const status = document.getElementById("weatherStatus");

            // Show loading message
            status.textContent = "Loading weather information...";

            weatherButton.disabled = true;
            weatherButton.textContent = "Loading...";

            // LaGrange, Georgia coordinates
            const weatherURL =
                "https://api.open-meteo.com/v1/forecast?latitude=33.0393&longitude=-85.0313&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto";

            try {

                // Request weather information
                const response = await fetch(weatherURL);

                if (!response.ok) {
                    throw new Error("Weather request failed.");
                }

                // Convert API response into JSON
                const data = await response.json();

                if (!data.current) {
                    throw new Error("Weather data is unavailable.");
                }

                const current = data.current;

                // Display current temperature
                updateText(
                    "temperature",
                    Math.round(current.temperature_2m) + "°F"
                );

                // Display weather description
                updateText(
                    "weatherDescription",
                    getWeatherDescription(current.weather_code)
                );

                // Display wind speed
                updateText(
                    "windSpeed",
                    "Wind: " + current.wind_speed_10m + " mph"
                );

                // Display humidity
                updateText(
                    "humidity",
                    "Humidity: " + current.relative_humidity_2m + "%"
                );

                status.textContent = "Weather updated successfully!";

            } catch (error) {

                console.error("Weather API Error:", error);

                status.textContent =
                    "Unable to load weather. Please check your internet connection and try again.";

            } finally {

                // Restore button
                weatherButton.disabled = false;
                weatherButton.textContent = "Get Current Weather";

            }

        });

    }

});



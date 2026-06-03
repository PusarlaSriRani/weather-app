# 🌦️ Weather App

A responsive Weather Application built using HTML, CSS, and JavaScript that fetches real-time weather information using the OpenWeatherMap API.

## 📌 Project Overview

This application allows users to search for any city and view current weather details such as:

- Temperature
- Weather Condition
- Humidity
- Wind Speed

The application fetches live weather data from the OpenWeatherMap API and displays it in a user-friendly interface.

---

## 🚀 Features

### Core Features

✅ Search weather by city name

✅ Real-time weather data

✅ Temperature display

✅ Weather condition display

✅ Humidity information

✅ Wind speed information

---

### Bonus Features

✅ Responsive Design

✅ Dark Mode Toggle

✅ Temperature Unit Toggle (°C / °F)

✅ Current Location Weather

✅ Weather Icons

✅ Attractive Background Image

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- OpenWeatherMap API

---

## 📂 Project Structure

```
weather-app/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
```

---

## 🔄 Working Process

### Step 1

User enters a city name.

### Step 2

JavaScript captures the city name.

### Step 3

The application sends a request to the OpenWeatherMap API.

### Step 4

API returns weather information in JSON format.

### Step 5

JavaScript extracts the required data and displays it on the webpage.

---

## 🌐 API Used

OpenWeatherMap Current Weather API

Example API Request:

```javascript
https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric
```

---

## 📋 JSON Data Example

```json
{
  "name": "Hyderabad",
  "main": {
    "temp": 32.5,
    "humidity": 40
  },
  "weather": [
    {
      "main": "Clouds"
    }
  ],
  "wind": {
    "speed": 6.24
  }
}
```

---

## ⚡ JavaScript Concepts Used

### Async / Await

Used for handling API requests asynchronously.

```javascript
const response = await fetch(url);
const data = await response.json();
```

### Fetch API

Used to retrieve weather data from the server.

```javascript
fetch(url);
```

### JSON Parsing

Used to convert API response into JavaScript objects.

```javascript
const data = await response.json();
```

### Event Handling

Used to handle button click actions.

```javascript
button.addEventListener("click", getWeather);
```

---

## 📱 Responsive Design

The application is fully responsive and works on:

- Desktop
- Laptop
- Tablet
- Mobile Devices

---

## 🎯 Learning Outcomes

Through this project, the following concepts were implemented:

- API Integration
- Fetch API
- Async/Await
- JSON Handling
- DOM Manipulation
- Responsive Web Design
- Event Handling
- CSS Styling
--

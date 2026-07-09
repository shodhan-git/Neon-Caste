import requests
from fastapi import HTTPException
from app.config import API_KEY
from cachetools import TTLCache

BASE_URL = "https://api.openweathermap.org/data/2.5/weather"
AQI_URL = "https://api.openweathermap.org/data/2.5/air_pollution"

weather_cache = TTLCache(
    maxsize=100,
    ttl=600
)


def format_weather(data):

    return {
        "city": data["name"],
        "country": data["sys"]["country"],

        "temperature": data["main"]["temp"],
        "feels_like": data["main"]["feels_like"],

        "humidity": data["main"]["humidity"],

        "wind_speed": data["wind"]["speed"],

        "weather": data["weather"][0]["main"],
        "description": data["weather"][0]["description"],
        "icon": data["weather"][0]["icon"],

        "lat": data["coord"]["lat"],
        "lon": data["coord"]["lon"],

        "visibility": data["visibility"]
    }

def build_response(data):

    air_data = get_aqi(
        data["coord"]["lat"],
        data["coord"]["lon"]
    )

    aqi = air_data["list"][0]["main"]["aqi"]

    formatted_data = format_weather(data)

    formatted_data["aqi"] = aqi
    formatted_data["aqi_label"] = get_aqi_label(aqi)

    return formatted_data

def get_weather_by_location(lat: float, lon: float):

    cache_key = f"loc:{round(lat,2)}:{round(lon,2)}"

    if cache_key in weather_cache:

        print(f"✅ Cache HIT: {cache_key}")

        return weather_cache[cache_key]

    print(f"🌐 Cache MISS: {cache_key}")

    params = {
        "lat": lat,
        "lon": lon,
        "appid": API_KEY,
        "units": "metric"
    }

    response = requests.get(
        BASE_URL,
        params=params,
        timeout=10
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.json()["message"]
        )

    data = response.json()

    result = build_response(data)

    weather_cache[cache_key] = result

    return result

def get_aqi(lat: float, lon: float):

    params = {
        "lat": lat,
        "lon": lon,
        "appid": API_KEY
    }

    response = requests.get(
        AQI_URL,
        params=params,
        timeout=10
    )
    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail="Couldn't fetch AQI"
        )

    return response.json()

def get_aqi_label(aqi: int):

    labels = {
        1: "Good",
        2: "Fair",
        3: "Moderate",
        4: "Poor",
        5: "Very Poor"
    }

    return labels.get(aqi, "Unknown")

def get_weather(city: str):

    city = city.lower()

    if city in weather_cache:

        print(f"Cache HIT: {city}")

        return weather_cache[city]

    print(f"Cache MISS: {city}")

    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric"
    }

    response = requests.get(BASE_URL, params=params)

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.json()["message"]
        )

    data = response.json()

    result = build_response(data)

    weather_cache[city] = result

    return result
from fastapi import APIRouter
from fastapi import Request
from app.limiter import limiter
from app.services import (
    get_weather,
    get_weather_by_location
)

router = APIRouter()


@router.get("/weather")
@limiter.limit("30/minute")
def weather(request: Request, city: str):

    return get_weather(city)

@router.get("/weather/location")
@limiter.limit("30/minute")
def weather_by_location(
    request: Request,
    lat: float,
    lon: float
):

    return get_weather_by_location(lat, lon)
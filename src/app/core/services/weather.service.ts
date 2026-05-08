import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { City } from '../models/city.model';
import { WeatherData, OpenMeteoCurrentResponse, wmoToWeather } from '../models/weather.model';
import { IWeatherService } from './weather-service.interface';

@Injectable({ providedIn: 'root' })
export class WeatherService implements IWeatherService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.open-meteo.com/v1/forecast';

  getWeather(city: City): Observable<WeatherData> {
    const params = {
      latitude: city.latitude,
      longitude: city.longitude,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
      wind_speed_unit: 'kmh',
    };

    return this.http.get<OpenMeteoCurrentResponse>(this.baseUrl, { params }).pipe(
      map((res) => {
        const c = res.current;
        const { condition, description } = wmoToWeather(c.weather_code);
        return {
          city: city.name,
          state: city.state,
          temperature: Math.round(c.temperature_2m),
          feelsLike: Math.round(c.apparent_temperature),
          humidity: c.relative_humidity_2m,
          windSpeed: Math.round(c.wind_speed_10m),
          condition,
          description,
          precipitation: c.precipitation,
          timestamp: new Date(c.time),
        };
      })
    );
  }
}

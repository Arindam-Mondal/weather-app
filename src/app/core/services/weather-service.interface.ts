import { Observable } from 'rxjs';
import { City } from '../models/city.model';
import { WeatherData } from '../models/weather.model';

export interface IWeatherService {
  getWeather(city: City): Observable<WeatherData>;
}

export const WEATHER_SERVICE_TOKEN = 'WEATHER_SERVICE';

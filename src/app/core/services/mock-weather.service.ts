import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { City } from '../models/city.model';
import { WeatherData, WeatherCondition } from '../models/weather.model';
import { IWeatherService } from './weather-service.interface';

const CITY_MOCK_CONDITIONS: Record<string, WeatherCondition> = {
  Mumbai:        'rainy',
  Delhi:         'sunny',
  Bangalore:     'partly-cloudy',
  Chennai:       'sunny',
  Kolkata:       'cloudy',
  Hyderabad:     'partly-cloudy',
  Pune:          'rainy',
  Ahmedabad:     'sunny',
  Jaipur:        'sunny',
  Lucknow:       'cloudy',
  Surat:         'sunny',
  Indore:        'partly-cloudy',
  Nagpur:        'sunny',
  Bhopal:        'cloudy',
  Patna:         'rainy',
  Kochi:         'rainy',
  Chandigarh:    'partly-cloudy',
  Guwahati:      'stormy',
  Visakhapatnam: 'rainy',
  Coimbatore:    'partly-cloudy',
  Varanasi:      'sunny',
  Amritsar:      'cloudy',
};

const CONDITION_DESCRIPTIONS: Record<WeatherCondition, string> = {
  'sunny':        'Clear sky',
  'partly-cloudy': 'Partly cloudy',
  'cloudy':       'Overcast',
  'rainy':        'Moderate rain',
  'stormy':       'Thunderstorm',
};

const MOCK_BASE: Record<WeatherCondition, Partial<WeatherData>> = {
  'sunny':        { temperature: 34, feelsLike: 38, humidity: 40, windSpeed: 14, precipitation: 0 },
  'partly-cloudy': { temperature: 28, feelsLike: 30, humidity: 58, windSpeed: 18, precipitation: 0 },
  'cloudy':       { temperature: 24, feelsLike: 24, humidity: 72, windSpeed: 20, precipitation: 0.1 },
  'rainy':        { temperature: 22, feelsLike: 22, humidity: 88, windSpeed: 25, precipitation: 4.5 },
  'stormy':       { temperature: 20, feelsLike: 18, humidity: 92, windSpeed: 45, precipitation: 12 },
};

@Injectable({ providedIn: 'root' })
export class MockWeatherService implements IWeatherService {
  getWeather(city: City): Observable<WeatherData> {
    const condition: WeatherCondition = CITY_MOCK_CONDITIONS[city.name] ?? 'partly-cloudy';
    const base = MOCK_BASE[condition];
    const data: WeatherData = {
      city: city.name,
      state: city.state,
      condition,
      description: CONDITION_DESCRIPTIONS[condition],
      timestamp: new Date(),
      temperature:   base.temperature!,
      feelsLike:     base.feelsLike!,
      humidity:      base.humidity!,
      windSpeed:     base.windSpeed!,
      precipitation: base.precipitation!,
    };
    return of(data).pipe(delay(600));
  }
}

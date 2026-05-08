export type WeatherCondition = 'sunny' | 'partly-cloudy' | 'cloudy' | 'rainy' | 'stormy';

export interface WeatherData {
  city: string;
  state: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: WeatherCondition;
  description: string;
  precipitation: number;
  timestamp: Date;
}

export interface OpenMeteoCurrentResponse {
  latitude: number;
  longitude: number;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
}

export const WMO_CODE_MAP: Record<number, { condition: WeatherCondition; description: string }> = {
  0:  { condition: 'sunny',        description: 'Clear sky' },
  1:  { condition: 'sunny',        description: 'Mainly clear' },
  2:  { condition: 'partly-cloudy', description: 'Partly cloudy' },
  3:  { condition: 'cloudy',       description: 'Overcast' },
  45: { condition: 'cloudy',       description: 'Foggy' },
  48: { condition: 'cloudy',       description: 'Icy fog' },
  51: { condition: 'rainy',        description: 'Light drizzle' },
  53: { condition: 'rainy',        description: 'Moderate drizzle' },
  55: { condition: 'rainy',        description: 'Dense drizzle' },
  61: { condition: 'rainy',        description: 'Slight rain' },
  63: { condition: 'rainy',        description: 'Moderate rain' },
  65: { condition: 'rainy',        description: 'Heavy rain' },
  80: { condition: 'rainy',        description: 'Slight showers' },
  81: { condition: 'rainy',        description: 'Moderate showers' },
  82: { condition: 'rainy',        description: 'Violent showers' },
  95: { condition: 'stormy',       description: 'Thunderstorm' },
  96: { condition: 'stormy',       description: 'Thunderstorm with hail' },
  99: { condition: 'stormy',       description: 'Heavy thunderstorm' },
};

export function wmoToWeather(code: number): { condition: WeatherCondition; description: string } {
  return WMO_CODE_MAP[code] ?? { condition: 'cloudy', description: 'Cloudy' };
}

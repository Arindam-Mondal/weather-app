import { computed, inject, InjectionToken } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, withHooks, patchState } from '@ngrx/signals';
import { City } from '../core/models/city.model';
import { WeatherData, WeatherCondition } from '../core/models/weather.model';
import { IWeatherService } from '../core/services/weather-service.interface';
import { INDIAN_CITIES } from '../core/constants/indian-cities.constant';

export const WEATHER_SERVICE = new InjectionToken<IWeatherService>('WeatherService');

interface WeatherState {
  selectedCity: City;
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
}

const initialState: WeatherState = {
  selectedCity: INDIAN_CITIES[0],
  weatherData: null,
  loading: false,
  error: null,
};

export const WeatherStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed(({ weatherData }) => ({
    condition: computed((): WeatherCondition => weatherData()?.condition ?? 'sunny'),
    hasData: computed(() => weatherData() !== null),
  })),

  withMethods((store) => {
    const svc = inject(WEATHER_SERVICE);
    return {
      loadWeather(city: City): void {
        patchState(store, { loading: true, error: null, selectedCity: city });
        svc.getWeather(city).subscribe({
          next: (data) => patchState(store, { weatherData: data, loading: false }),
          error: () => patchState(store, { error: 'Failed to load weather data', loading: false }),
        });
      },
    };
  }),

  withHooks({
    onInit(store) {
      store.loadWeather(store.selectedCity());
    },
  })
);

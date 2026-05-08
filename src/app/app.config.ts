import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { WEATHER_SERVICE } from './store/weather.store';
import { WeatherService } from './core/services/weather.service';
// To use mock data instead, replace WeatherService with MockWeatherService below
import { MockWeatherService } from './core/services/mock-weather.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: WEATHER_SERVICE, useClass: WeatherService },
    // { provide: WEATHER_SERVICE, useClass: MockWeatherService },
  ],
};

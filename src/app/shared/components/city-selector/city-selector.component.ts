import { Component, inject } from '@angular/core';
import { WeatherStore } from '../../../store/weather.store';
import { INDIAN_CITIES } from '../../../core/constants/indian-cities.constant';
import { City } from '../../../core/models/city.model';

@Component({
  selector: 'app-city-selector',
  standalone: true,
  template: `
    <div class="selector-wrap">
      <span class="location-icon">📍</span>
      <select
        class="city-select"
        [value]="store.selectedCity().name"
        (change)="onCityChange($event)"
        aria-label="Select Indian city"
      >
        @for (city of cities; track city.name) {
          <option [value]="city.name">{{ city.name }}, {{ city.state }}</option>
        }
      </select>
      <span class="chevron">▾</span>
    </div>
  `,
  styles: [`
    .selector-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
      background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 24px;
      padding: 8px 14px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .selector-wrap:hover { background: rgba(255,255,255,0.22); }
    .location-icon { font-size: 16px; }
    .city-select {
      background: transparent;
      border: none;
      color: white;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      outline: none;
      appearance: none;
      -webkit-appearance: none;
      max-width: 180px;
    }
    .city-select option {
      background: #1a73e8;
      color: white;
    }
    .chevron {
      color: rgba(255,255,255,0.8);
      font-size: 12px;
      pointer-events: none;
    }
  `],
})
export class CitySelectorComponent {
  protected readonly store = inject(WeatherStore);
  protected readonly cities: City[] = INDIAN_CITIES;

  protected onCityChange(event: Event): void {
    const name = (event.target as HTMLSelectElement).value;
    const city = this.cities.find((c) => c.name === name);
    if (city) this.store.loadWeather(city);
  }
}

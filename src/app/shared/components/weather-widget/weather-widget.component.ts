import { Component, inject } from '@angular/core';
import { WeatherStore } from '../../../store/weather.store';
import { WeatherAnimationsComponent } from '../weather-animations/weather-animations.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-weather-widget',
  standalone: true,
  imports: [WeatherAnimationsComponent, DatePipe],
  template: `
    <div class="widget-card" [attr.data-condition]="store.condition()">
      <!-- Animation panel -->
      <div class="animation-panel">
        <app-weather-animations />
      </div>

      <!-- Info panel -->
      <div class="info-panel">
        @if (store.loading()) {
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Fetching weather data...</p>
          </div>
        } @else if (store.error()) {
          <div class="error-state">
            <span class="error-icon">⚠️</span>
            <p>{{ store.error() }}</p>
          </div>
        } @else if (store.hasData()) {
          <div class="weather-info">
            <div class="city-name">
              <span class="location-pin">📍</span>
              <div>
                <h2>{{ store.weatherData()?.city }}</h2>
                <span class="state">{{ store.weatherData()?.state }}</span>
              </div>
            </div>

            <div class="temp-block">
              <span class="temp-value">{{ store.weatherData()?.temperature }}°</span>
              <span class="temp-unit">C</span>
            </div>

            <div class="condition-badge" [attr.data-cond]="store.condition()">
              {{ store.weatherData()?.description }}
            </div>

            <div class="stats-grid">
              <div class="stat">
                <span class="stat-icon">🌡</span>
                <div>
                  <span class="stat-label">Feels like</span>
                  <span class="stat-value">{{ store.weatherData()?.feelsLike }}°C</span>
                </div>
              </div>
              <div class="stat">
                <span class="stat-icon">💧</span>
                <div>
                  <span class="stat-label">Humidity</span>
                  <span class="stat-value">{{ store.weatherData()?.humidity }}%</span>
                </div>
              </div>
              <div class="stat">
                <span class="stat-icon">💨</span>
                <div>
                  <span class="stat-label">Wind</span>
                  <span class="stat-value">{{ store.weatherData()?.windSpeed }} km/h</span>
                </div>
              </div>
              <div class="stat">
                <span class="stat-icon">🌧</span>
                <div>
                  <span class="stat-label">Precipitation</span>
                  <span class="stat-value">{{ store.weatherData()?.precipitation }} mm</span>
                </div>
              </div>
            </div>

            <div class="timestamp">
              Updated: {{ store.weatherData()?.timestamp | date:'HH:mm, dd MMM' }}
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .widget-card {
      width: 100%;
      height: 100%;
      border-radius: 20px;
      overflow: hidden;
      box-shadow:
        0 25px 60px rgba(0,0,0,0.4),
        0 0 0 1px rgba(255,255,255,0.08);
      display: flex;
      flex-direction: column;
      background: rgba(15, 25, 50, 0.85);
      backdrop-filter: blur(12px);
      transition: box-shadow 0.4s ease;
    }
    .widget-card:hover {
      box-shadow:
        0 30px 80px rgba(0,0,0,0.5),
        0 0 0 1px rgba(255,255,255,0.12);
    }

    /* Animation panel top half */
    .animation-panel {
      flex: 0 0 220px;
      overflow: hidden;
      position: relative;
    }

    /* Info panel bottom half */
    .info-panel {
      flex: 1;
      padding: 20px 24px 24px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    /* Loading */
    .loading-state, .error-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      color: rgba(255,255,255,0.7);
      padding: 20px;
      min-height: 200px;
    }
    .spinner {
      width: 36px;
      height: 36px;
      border: 3px solid rgba(255,255,255,0.15);
      border-top-color: #42a5f5;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    .error-icon { font-size: 32px; }
    .error-state p { color: #ef9a9a; }

    /* City name */
    .city-name {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }
    .location-pin { font-size: 18px; }
    .city-name h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 700;
      color: white;
      line-height: 1.1;
    }
    .state {
      font-size: 12px;
      color: rgba(255,255,255,0.6);
    }

    /* Temperature */
    .temp-block {
      display: flex;
      align-items: flex-start;
      line-height: 1;
      margin-bottom: 10px;
    }
    .temp-value {
      font-size: 72px;
      font-weight: 800;
      color: white;
      letter-spacing: -4px;
      text-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }
    .temp-unit {
      font-size: 22px;
      font-weight: 400;
      color: rgba(255,255,255,0.7);
      margin-top: 12px;
    }

    /* Condition badge */
    .condition-badge {
      display: inline-block;
      padding: 4px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 16px;
      width: fit-content;
      letter-spacing: 0.3px;
    }
    :host .condition-badge[data-cond='sunny']        { background: rgba(255,193,7,0.2);  color: #ffd54f; border: 1px solid rgba(255,193,7,0.3); }
    :host .condition-badge[data-cond='partly-cloudy'] { background: rgba(100,181,246,0.2); color: #90caf9; border: 1px solid rgba(100,181,246,0.3); }
    :host .condition-badge[data-cond='cloudy']        { background: rgba(176,190,197,0.2); color: #b0bec5; border: 1px solid rgba(176,190,197,0.3); }
    :host .condition-badge[data-cond='rainy']         { background: rgba(33,150,243,0.2);  color: #64b5f6; border: 1px solid rgba(33,150,243,0.3); }
    :host .condition-badge[data-cond='stormy']        { background: rgba(103,58,183,0.2);  color: #ce93d8; border: 1px solid rgba(103,58,183,0.3); }

    /* Stats grid */
    .stats-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 14px;
    }
    .stat {
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(255,255,255,0.06);
      border-radius: 10px;
      padding: 8px 10px;
      border: 1px solid rgba(255,255,255,0.08);
    }
    .stat-icon { font-size: 20px; }
    .stat > div {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }
    .stat-label {
      font-size: 10px;
      color: rgba(255,255,255,0.5);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .stat-value {
      font-size: 14px;
      font-weight: 600;
      color: white;
    }

    /* Timestamp */
    .timestamp {
      font-size: 11px;
      color: rgba(255,255,255,0.35);
      text-align: right;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `],
})
export class WeatherWidgetComponent {
  protected readonly store = inject(WeatherStore);
}

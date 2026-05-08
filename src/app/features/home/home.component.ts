import { Component } from '@angular/core';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { WeatherWidgetComponent } from '../../shared/components/weather-widget/weather-widget.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent, WeatherWidgetComponent],
  template: `
    <div class="page">
      <app-header />
      <main class="main">
        <div class="widget-container">
          <app-weather-widget />
        </div>
      </main>
    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .main {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px 20px;
    }
    .widget-container {
      width: 42%;
      min-width: 360px;
      max-width: 600px;
      min-height: 500px;
      animation: widget-enter 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
    }
    @keyframes widget-enter {
      from {
        opacity: 0;
        transform: translateY(30px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `],
})
export class HomeComponent {}

import { Component, inject } from '@angular/core';
import { WeatherStore } from '../../../store/weather.store';
import { SunnyAnimationComponent } from './sunny-animation/sunny-animation.component';
import { CloudyAnimationComponent } from './cloudy-animation/cloudy-animation.component';
import { RainyAnimationComponent } from './rainy-animation/rainy-animation.component';

@Component({
  selector: 'app-weather-animations',
  standalone: true,
  imports: [SunnyAnimationComponent, CloudyAnimationComponent, RainyAnimationComponent],
  template: `
    @switch (store.condition()) {
      @case ('sunny') {
        <app-sunny-animation />
      }
      @case ('partly-cloudy') {
        <app-cloudy-animation [partly]="true" />
      }
      @case ('cloudy') {
        <app-cloudy-animation [partly]="false" />
      }
      @case ('rainy') {
        <app-rainy-animation [intense]="false" />
      }
      @case ('stormy') {
        <app-rainy-animation [intense]="true" />
      }
      @default {
        <app-cloudy-animation />
      }
    }
  `,
  styles: [`
    :host { display: block; width: 100%; height: 100%; }
  `],
})
export class WeatherAnimationsComponent {
  protected readonly store = inject(WeatherStore);
}

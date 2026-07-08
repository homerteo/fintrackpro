import { Injectable, signal, computed, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DashboardConfig } from './dashboard-config.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardStoreService {
  private readonly platformId = inject(PLATFORM_ID);


  private readonly _theme = signal<'light' | 'dark'>('light');
  private readonly _isPaused = signal<boolean>(false);
  private readonly _bufferFrequencyMs = signal<number>(1000);

  public readonly theme = this._theme.asReadonly();
  public readonly isPaused = this._isPaused.asReadonly();
  public readonly bufferFrequencyMs = this._bufferFrequencyMs.asReadonly();
  public readonly config = computed<DashboardConfig>(() => ({
    theme: this._theme(),
    isPaused: this._isPaused(),
    bufferFrequencyMs: this._bufferFrequencyMs()
  }));

  constructor() {
    this.setInitialConfig();
    effect(() => {
      const config = this.config();
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('dashboardConfig', JSON.stringify(config));
      }
    });
  }

  public setTheme(theme: 'light' | 'dark'): void {
    this._theme.set(theme);
  }

  public setIsPaused(isPaused: boolean): void {
    this._isPaused.set(isPaused);
  }

  public setBufferFrequencyMs(bufferFrequencyMs: number): void {
    this._bufferFrequencyMs.set(bufferFrequencyMs);
  }

  private setInitialConfig(): void {
    if (isPlatformBrowser(this.platformId)) {
      const configString = localStorage.getItem('dashboardConfig');
      if (configString) {
        try {
          const config: DashboardConfig = JSON.parse(configString);
          this._theme.set(config.theme);
          this._isPaused.set(config.isPaused);
          this._bufferFrequencyMs.set(config.bufferFrequencyMs);
        } catch (error) {
          console.error('Error parsing dashboardConfig from localStorage:', error);
        }
      }
    }
  }
}

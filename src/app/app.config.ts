import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/http/auth.interceptor';
import { RULE_STRATEGIES } from './features/dashboard/domain/tokens/rule-strategy.token';
import { GreaterThanStrategy } from './features/dashboard/domain/strategies/greater-than.strategy';
import { BetweenStrategy } from './features/dashboard/domain/strategies/between.strategy';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: RULE_STRATEGIES, useClass: GreaterThanStrategy, multi: true },
    { provide: RULE_STRATEGIES, useClass: BetweenStrategy, multi: true },
  ]
};

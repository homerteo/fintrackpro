import { InjectionToken } from '@angular/core';
import { RuleStrategy } from '../models/rule-strategy.interface';

export const RULE_STRATEGIES = new InjectionToken<RuleStrategy[]>('RULE_STRATEGIES');

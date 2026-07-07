import { Transaction } from '../transaction.model';
import { Rule } from './rule.model';

export interface RuleStrategy {
  readonly operator: string;
  evaluar(transaccion: Transaction, regla: Rule): boolean;
  readonly uiConfig: UIConfig;
}

export interface UIConfig {
  label: string;
  tipoInput: 'single' | 'range' | 'text';
}

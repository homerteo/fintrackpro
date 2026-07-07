import { Transaction } from '../transaction.model';
import { Rule } from './rule.model';

export interface RuleStrategy {
  readonly operator: string;
  evaluar(transaccion: Transaction, regla: Rule): boolean;
}

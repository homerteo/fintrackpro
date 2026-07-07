import { Injectable } from '@angular/core';
import { RuleStrategy, UIConfig } from '../models/rule-strategy.interface';
import { Transaction } from '../transaction.model';
import { Rule } from '../models/rule.model';

@Injectable()
export class GreaterThanStrategy implements RuleStrategy {
  readonly operator = 'GREATER_THAN';

  evaluar(transaccion: Transaction, regla: Rule): boolean {
    const valorTransaccion = transaccion[regla.campo as keyof Transaction] as number;
    return valorTransaccion > (regla.valor as number);
  }

  readonly uiConfig: UIConfig = {
    label: 'Mayor que',
    tipoInput: 'single'
  };
}

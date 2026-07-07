import { Injectable } from '@angular/core';
import { RuleStrategy, UIConfig } from '../models/rule-strategy.interface';
import { Transaction } from '../transaction.model';
import { Rule } from '../models/rule.model';

@Injectable()
export class BetweenStrategy implements RuleStrategy {
  readonly operator = 'BETWEEN';

  evaluar(transaccion: Transaction, regla: Rule): boolean {
    const valorTransaccion = transaccion[regla.campo as keyof Transaction] as number;
    const [min, max] = regla.valor as [number, number];
    return valorTransaccion >= min && valorTransaccion <= max;
  }

  readonly uiConfig: UIConfig = {
    label: 'Entre',
    tipoInput: 'range'
  };
}

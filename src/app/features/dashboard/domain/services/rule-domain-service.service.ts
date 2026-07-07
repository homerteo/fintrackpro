import { Injectable, signal } from '@angular/core';
import { Rule } from '../models/rule.model';

@Injectable({
  providedIn: 'root'
})
export class RuleDomainService {
  private readonly _rules = signal<Rule[]>([{
    id: 'alerta-gasto-alto',
    campo:  'monto',
    operador: 'GREATER_THAN',
    valor: 80,
  }]);
  public readonly rules = this._rules.asReadonly();

  public agregarRegla(nuevaRegla: Rule): void {
    this._rules.update((reglas) => [...reglas, nuevaRegla]);
  }

  eliminarRegla(id: string): void {
    this._rules.update((reglas) => reglas.filter(regla => regla.id !== id));
  }

  constructor() { }
}

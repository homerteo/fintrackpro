import { inject, Injectable } from '@angular/core';
import { Transaction } from '../transaction.model';
import { Rule } from '../models/rule.model';
import { RuleStrategy } from '../models/rule-strategy.interface';
import { RULE_STRATEGIES } from '../tokens/rule-strategy.token';

@Injectable({
  providedIn: 'root'
})
export class RuleEvaluatorService {
  private readonly strategiesMap: Map<string, RuleStrategy>;

  constructor() {
    const strategies = inject(RULE_STRATEGIES);
    this.strategiesMap = new Map(strategies.map(s => [s.operator, s]));
  }

  /**
   * Filtra las transacciones basándose en un conjunto dinámico de reglas.
   */
  public evaluarTransacciones(transacciones: Transaction[], reglas: Rule[]): Transaction[] {
    if (!reglas || reglas.length === 0) return transacciones;

    // 1. COMPILACIÓN: Creamos una única función validadora a partir de las reglas
    const predicadoCompuesto = this.compilarReglas(reglas);

    // 2. EJECUCIÓN: Recorremos las transacciones una sola vez (O(n)) de forma ultra-eficiente
    return transacciones.filter(predicadoCompuesto);
  }

  /**
   * Transforma un array de reglas en una única función booleana compuesta (Predicado)
   */
  private compilarReglas(reglas: Rule[]): (t: Transaction) => boolean {
    // Obtenemos las estrategias correspondientes a cada regla una sola vez antes del bucle
    const reglasConEstrategia = reglas.map(regla => ({
      regla,
      estrategia: this.getStrategy(regla.operador)
    }));

    // Cortocircuito lógico: la transacción es anómala si cumple AL MENOS UNA regla
    return (transaccion: Transaction) => {
      return reglasConEstrategia.some(({ regla, estrategia }) =>
        estrategia.evaluar(transaccion, regla)
      );
    };
  }

  public getStrategy(operador: string): RuleStrategy {
    const strategy = this.strategiesMap.get(operador);
    if (!strategy) {
      throw new Error(`No se encontró estrategia para el operador: ${operador}`);
    }
    return strategy;
  }
}


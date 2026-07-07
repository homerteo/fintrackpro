import { Injectable, inject, signal, effect, computed } from '@angular/core';
import { TransactionDomainService } from './transaction-domain.service';

@Injectable({
  providedIn: 'root'
})
export class AlertDomainService {
  private readonly transactionDomain = inject(TransactionDomainService);

  private readonly _alertaMensaje = signal<string | null>(null);
  public readonly alertaMensaje = this._alertaMensaje.asReadonly();

  constructor() {
    effect(() => {
      const transacciones = this.transactionDomain.transactions();

      const gastoAnomalo = transacciones.find(t => t.tipo === 'Gasto' && t.monto > 80);

      if(gastoAnomalo && !this._alertaMensaje()) {
        this.dispararAlerta(`Se ha detectado un gasto anómalo de $${gastoAnomalo.monto}$ en la categoría ${gastoAnomalo.categoria}`);
      }
    })
  }

  private dispararAlerta(mensaje: string): void {
    this._alertaMensaje.set(mensaje);

    setTimeout(() => {
      this._alertaMensaje.set(null);
    }, 5000);
  }
}

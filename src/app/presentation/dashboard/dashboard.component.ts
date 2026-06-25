import { Component, inject, computed, ChangeDetectionStrategy, effect } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { TransactionDomainService } from './../../core/services/transaction-domain.service';
import { AlertDomainService } from './../../core/services/alert-domain.service';
import { TablaTransaccionesComponent } from './../tabla-transacciones/tabla-transacciones.component';
import { AuthService } from './../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe, TablaTransaccionesComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private readonly transactionDomainService = inject(TransactionDomainService);
  private readonly alertDomainService = inject(AlertDomainService);
  private readonly authService = inject(AuthService);
  private readonly transactionsSignal = this.transactionDomainService.transactions;

  public readonly mensajeAlerta = this.alertDomainService.alertaMensaje;

  private readonly totals = computed(() => {
    return this.transactionsSignal().reduce(
      (acc, transaction) => {
        if (transaction.tipo === 'Ingreso') {
          acc.ingresos += transaction.monto;
        } else {
          acc.gastos += transaction.monto;
        }
        return acc;
      },
      { ingresos: 0, gastos: 0 }
    );
  });

  public readonly totalIngresos = computed(() => this.totals().ingresos);
  public readonly totalGastos = computed(() => this.totals().gastos);
  public readonly balanceNeto = computed(() => this.totalIngresos() - this.totalGastos());
  public readonly transacciones = computed(() => this.transactionsSignal());

  logout() {
    this.authService.logout();
  }
}

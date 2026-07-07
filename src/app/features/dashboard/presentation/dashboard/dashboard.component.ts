import { Component, inject, computed, ChangeDetectionStrategy, effect } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { AlertDomainService } from '../../domain/services/alert-domain.service';
import { TablaTransaccionesComponent } from '../tabla-transacciones/tabla-transacciones.component';
import { RuleFormComponentComponent } from '../rule-form-component/rule-form-component.component';
import { AuthService } from '../../../../core/auth/auth.service';
import { TransactionDomainService } from '../../domain/services/transaction-domain.service';
import { RuleDomainService } from '../../domain/services/rule-domain-service.service';
import { RuleEvaluatorService } from '../../domain/services/rule-evaluator.service';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe, TablaTransaccionesComponent, RuleFormComponentComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private readonly transactionDomainService = inject(TransactionDomainService);
  private readonly ruleDomainService = inject(RuleDomainService);
  private readonly ruleEvaluatorService = inject(RuleEvaluatorService);
  private readonly alertDomainService = inject(AlertDomainService);
  private readonly authService = inject(AuthService);
  private readonly transactionsSignal = this.transactionDomainService.transactions;

  public readonly mensajeAlerta = this.alertDomainService.alertaMensaje;

  public readonly anomaliasDetectadas = computed(() => this.ruleEvaluatorService.evaluarTransacciones(this.transactionsSignal(), this.ruleDomainService.rules()));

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

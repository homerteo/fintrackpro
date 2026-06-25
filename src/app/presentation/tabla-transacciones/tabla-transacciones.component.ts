import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { Transaction } from '../../core/models/transaction.model';

@Component({
  selector: 'app-tabla-transacciones',
  standalone: true,
  templateUrl: './tabla-transacciones.component.html',
  styleUrls: ['./tabla-transacciones.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TablaTransaccionesComponent {
  public readonly transacciones = input.required<Transaction[]>();
  protected readonly columnas = ['Fecha', 'Tipo', 'Categoria', 'Monto'];
}


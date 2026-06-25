import { inject, Injectable, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TransactionStreamService } from './../../data/datasources/transaction-stream.service';
import { Transaction } from '../models/transaction.model';
import { bufferTime, map, scan } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TransactionDomainService {
  private readonly transactionStreamService = inject(TransactionStreamService);
  // Los componentes de angular consumen signals de forma más eficiente que observables
  private readonly transactionsState: Signal<Transaction[]>;

  get transactions(): Signal<Transaction[]> {
    return this.transactionsState;
  }

  constructor() {
    this.transactionsState = toSignal(
      this.transactionStreamService.emitTransactions().pipe(
        // Agrupo las transacciones emitidas en intervalos de 1 segundo
        bufferTime(1000),
        // Filtro los buffers vacíos para no disprar renderizados innecesarios
        map(newTransactions => newTransactions.filter(t => t!== undefined)),
        // Scan funciona como un reduce a lo largo del tiempo, acumulando el estado previo
        scan((acc: Transaction[], newTransactions: Transaction[]) => {
            // Se mantiene inmutabilidad,
            // en el signal es importante para que en la estrategia onPush el signal de angular detecte el cambio
            const updatedList = [...newTransactions, ...acc];
            // Se limita el buffer para evitar memory leaks
            return updatedList.slice(0, 100);
        }, [])
      ),
      { initialValue: []} // Valor inicial del signal
    )
  }
}

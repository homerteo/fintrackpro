import { inject, Injectable, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TransactionStreamService } from './../../data/datasources/transaction-stream.service';
import { Transaction } from '../models/transaction.model';
import { bufferTime, catchError, map, retry, scan } from 'rxjs/operators';
import { EMPTY } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionDomainService {
  private readonly transactionStreamService = inject(TransactionStreamService);
  private readonly transactionsState: Signal<Transaction[]>;

  get transactions(): Signal<Transaction[]> {
    return this.transactionsState;
  }

  constructor() {
    this.transactionsState = toSignal(
      this.transactionStreamService.emitTransactions().pipe(
        retry({ count: 3, delay: 1000 }),
        catchError(err => {
          console.error('Error crítico tras 3 reintentos. El stream se detendrá de forma controlada:', err);
          return EMPTY;
        }),
        bufferTime(1000),
        map(newTransactions => newTransactions.filter(t => t!== undefined)),
        scan((acc: Transaction[], newTransactions: Transaction[]) => {
            const updatedList = [...newTransactions, ...acc];
            return updatedList.slice(0, 100);
        }, [])
      ),
      { initialValue: []}
    )
  }
}

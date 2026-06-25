import { Injectable } from '@angular/core';
import { map, timer  } from 'rxjs';
import { TransactionDTO } from './../dtos/transaction';
import { Transaction, Categoria } from './../../core/models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionStreamService {

  constructor() { }

  emitTransactions() {
    return timer(0, 50).pipe(
      map(() => {
        const categoriaKeys = Object.keys(Categoria) as Array<keyof typeof Categoria>;
        const randomKey = categoriaKeys[Math.floor(Math.random() * categoriaKeys.length)];
        const dto: TransactionDTO = {
          id: Math.random().toString(36).substring(2, 15),
          timestamp: Date.now(),
          monto: parseFloat((Math.random() * 100).toFixed(2)),
          categoria: Categoria[randomKey],
          tipo: Math.random() > 0.5 ? 'Ingreso' : 'Gasto'
        };
        return this.mapToDomain(dto);
      })
    );
  }

  private mapToDomain(dto: TransactionDTO): Transaction {
    return {
      id: dto.id,
      timestamp: dto.timestamp,
      monto: dto.monto,
      categoria: dto.categoria as Categoria,
      tipo: dto.tipo as 'Ingreso' | 'Gasto',
      fechaFormateada: new Date(dto.timestamp).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
    };
  }
}

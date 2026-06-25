import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, Subject, timer } from 'rxjs';
import { TransactionDTO } from './../dtos/transaction';
import { Categoria } from './../../core/models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionStreamService {
  private readonly platformId = inject(PLATFORM_ID);
  private worker!: Worker;

  // El Subject centraliza las transacciones ya mapeadas por el worker
  private readonly transaction$ = new Subject<any>();

  constructor() {
    // Protección defensiva por si en el futuro se llega a habilitar SSR
    if (isPlatformBrowser(this.platformId)) {
      this.initWorker();
      this.startStreaming();
    }
  }

  private initWorker(): void {
    if (typeof Worker !== 'undefined') {
      // Ojo a la extensión: al instanciar workers en Angular modernos con Vite,
      // se suele apuntar al archivo sin la extensión .ts directamente o dejas que el bundler lo resuelva.
      this.worker = new Worker(new URL('./../workers/transaction-mapper.worker', import.meta.url), {
        type: 'module'
      });

      // ESCUCHAMOS AL WORKER: Cuando el hilo secundario termine, nos pasa la data limpia
      this.worker.onmessage = ({ data }) => {
        this.transaction$.next(data);
      };

      this.worker.onerror = (err) => {
        this.transaction$.error(err);
      };
    } else {
      console.warn('Web Workers no soportados. Se requiere fallback en hilo principal.');
    }
  }

  private startStreaming(): void {
    // El timer corre de forma interna e independiente en el servicio (patrón productor)
    timer(0, 50).subscribe(() => {
      const dto = this.generateRawDto();

      if (this.worker) {
        // ENVIAMOS AL WORKER: Mandamos el DTO crudo al hilo secundario
        this.worker.postMessage(dto);
      } else {
        // Fallback síncrono si el navegador es extremadamente viejo y no soporta Workers
        this.transaction$.next(this.fallbackMapToDomain(dto));
      }
    });
  }

  // Los componentes externos consumen este único flujo centralizado
  public emitTransactions(): Observable<any> {
    return this.transaction$.asObservable();
  }

  private generateRawDto(): TransactionDTO {
    const categoriaKeys = Object.keys(Categoria) as Array<keyof typeof Categoria>;
    const randomKey = categoriaKeys[Math.floor(Math.random() * categoriaKeys.length)];

    return {
      id: Math.random().toString(36).substring(2, 15),
      timestamp: Date.now(),
      monto: parseFloat((Math.random() * 100).toFixed(2)),
      categoria: Categoria[randomKey],
      tipo: Math.random() > 0.5 ? 'Ingreso' : 'Gasto'
    };
  }

  private fallbackMapToDomain(dto: TransactionDTO) {
    return {
      ...dto,
      fechaFormateada: new Date(dto.timestamp).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
    };
  }
}

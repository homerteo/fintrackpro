export interface Transaction {
  id: string;
  timestamp: number;
  monto: number;
  categoria: Categoria;
  tipo: 'Ingreso' | 'Gasto';
  fechaFormateada?: string;
}

export enum Categoria {
  Comida = 'Comida',
  Transporte = 'Transporte',
  Entretenimiento = 'Entretenimiento',
  Salud = 'Salud',
  ServiciosPublicos = 'Servicios Públicos',
  Otros = 'Otros'
}

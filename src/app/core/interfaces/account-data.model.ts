export interface AccountDetailsResponse {
  cuentas: CuentaResponse[] | null;
  totalCuenta: string;
  totalTotalCuenta: string;
  creditos: CreditoResponse[] | null;
  totalCredito: string;
  totalCupoUtilizado: string;
  cdts: CdtResponse[] | null;
  totalCdt: string;
}

// -------------------- CUENTA --------------------
export interface CuentaResponse {
  id: string;
  numeroProducto: string;
  numeroProductoCompleto: string;
  tipoProducto: string;
  tipoCuenta: string;
  saldoDisponible: string;
  origenPago: boolean;
  saldoTotal: string;
  tipoOperacionCuenta: string;
  estadoCuenta: number;
  aplicaInteres: string;
  rentabilidad: string;
}

// -------------------- CREDITO --------------------
export interface CreditoResponse {
  id: string;
  numeroProducto: string;
  tipoCredito: string;
  pagoMinimo: string;
  fechaPagoMinimo: string;
  totalPago: string;
  diasMora: string;
  saldoMora: string;
  cupoGobal: string;
  cupoDisponible: string;
  fechaPago: string;
  valorPago: string;
  linea: string;
  origenAlianza: string;
  cupoUtilizado: string;
}

// -------------------- CDT --------------------
export interface CdtResponse {
  id: string;
  totalPago: string;
  numeroProducto: string;
  tipoCdt: string;
  plazo: string;
  fechaVencimento: string;
  monto: string;
  tasaAnual: string;
  pagoInteres: string;
  condicionManejo: string;
  fechaConstituicion: string;
  fechaRenovacion: string;
  tasaNominal: string;
}

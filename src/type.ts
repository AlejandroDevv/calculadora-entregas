export interface EntregaDia {
  id: string;
  cidade: string;
  km: number;
  data: string;
  gastoCombustivel: number;
  pacotes: number;
  valorRecebido: number;
}

export interface Cidade {
  id: number;
  nome: string;
}
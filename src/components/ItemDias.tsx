import type { EntregaDia } from "../type";

interface ItemDiaProps {
  dia: EntregaDia;
  excluirDia: (id: string) => void;
}

export default function ItemDia({ dia, excluirDia }: ItemDiaProps) {
  return (
    <li>
      {dia.data} | {dia.cidade} | {dia.km} km | Lucro: R${" "}
      {(dia.valorRecebido - dia.gastoCombustivel).toFixed(2)}
      <button onClick={() => excluirDia(dia.id)}>Excluir</button>
    </li>
  );
}

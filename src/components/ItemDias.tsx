import type { EntregaDia } from "../type";

interface ItemDiaProps {
  dia: EntregaDia;
  excluirDia: (id: string) => void;
}

export default function ItemDia({ dia, excluirDia }: ItemDiaProps) {
  const lucro = dia.valorRecebido - dia.gastoCombustivel;
  return (
    <li>
      {dia.data} | {dia.cidade} | {dia.km} km | Lucro:{" "}
      {lucro.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      <button onClick={() => excluirDia(dia.id)}>Excluir</button>
    </li>
  );
}

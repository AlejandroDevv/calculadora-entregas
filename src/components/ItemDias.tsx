import type { EntregaDia } from "../type";

interface ItemDiaProps {
  dia: EntregaDia;
  excluirDia: (id: string) => void;
}

export default function ItemDia({ dia, excluirDia }: ItemDiaProps) {
  const lucro = dia.valorRecebido - dia.gastoCombustivel;
  const dataFormatada = new Date(dia.data + "T00:00:00").toLocaleDateString("pt-BR")
  return (
    <li>
      {dataFormatada} | {dia.cidade} | {dia.km} km | Lucro:{" "}
      {lucro.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      <button onClick={() => excluirDia(dia.id)}>Excluir</button>
    </li>
  );
}

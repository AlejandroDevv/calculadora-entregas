import type { EntregaDia } from "../type";
import ItemDia from "./ItemDias"

interface ListaDiasProps {
  dias: EntregaDia[];
  excluirDia: (id:string) => void;
}

export default function ListaDias({ dias, excluirDia }: ListaDiasProps) {
  const lucroTotal = dias.reduce((soma, dia) => {
    return soma + (dia.valorRecebido - dia.gastoCombustivel);
  }, 0);

  const diasOrdenados = [...dias].sort((a, b) => b.data.localeCompare(a.data));

  return (
    <>
      <ul>
        {diasOrdenados.map((dia) => (
          <ItemDia key={dia.id} dia={dia} excluirDia={excluirDia}/>
        ))}
      </ul>
      <p>Lucro total: {lucroTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
    </>
  );
}

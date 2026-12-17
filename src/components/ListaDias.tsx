import type { EntregaDia } from "../type";

interface ListaDiasProps {
  dias: EntregaDia[];
  excluirDia: (id:string) => void;
}

export default function ListaDias({ dias, excluirDia }: ListaDiasProps) {
  const lucroTotal = dias.reduce((soma, dia) => {
    return soma + (dia.valorRecebido - dia.gastoCombustivel);
  }, 0);

  return (
    <>
      <ul>
        {dias.map((dia) => (
          <li key={dia.id}>
            {dia.data} | {dia.cidade} | {dia.km} km | Lucro: R${" "}
            {(dia.valorRecebido - dia.gastoCombustivel).toFixed(2)}
            <button onClick={() => excluirDia(dia.id)}>Excluir</button>
          </li>
        ))}
      </ul>
      <p>Lucro total: R$ {lucroTotal.toFixed(2)}</p>
    </>
  );
}

import { useState } from "react";
import type { EntregaDia } from "../type";
import ItemDia from "./ItemDias";

interface ListaDiasProps {
  dias: EntregaDia[];
  excluirDia: (id: string) => void;
}

export default function ListaDias({ dias, excluirDia }: ListaDiasProps) {
  const [mesSelecionado, setMesSelecionado] = useState("");
  const diasFiltrados = dias.filter((dia) =>
    dia.data.startsWith(mesSelecionado),
  );

  const lucroTotal = diasFiltrados.reduce((soma, dia) => {
    return soma + (dia.valorRecebido - dia.gastoCombustivel);
  }, 0);

  const diasOrdenados = [...diasFiltrados].sort((a, b) =>
    b.data.localeCompare(a.data),
  );

  return (
    <>
    <label htmlFor="mes" className="block mt-4 mb-2">
      Filtrar por mês
    </label>
      <input
        className="border border-slate-400 focus:ring-1 focus:border-indigo-600 focus:outline-none text-center rounded-lg px-3 py-2"
        type="month"
        id="mes"
        value={mesSelecionado}
        onChange={(e) => setMesSelecionado(e.target.value)}
      />
      <ul className="flex flex-col gap-2 mt-4">
        {diasOrdenados.map((dia) => (
          <ItemDia key={dia.id} dia={dia} excluirDia={excluirDia} />
        ))}
      </ul>
      <p className="mt-4 text-lg font-bold">
        Lucro total:{" "}
        <span className={lucroTotal >= 0 ? "text-emerald-700" : "text-red-700"}>
          {lucroTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </span>
      </p>
    </>
  );
}

import type { EntregaDia } from "../type";

interface ItemDiaProps {
  dia: EntregaDia;
  excluirDia: (id: string) => void;
}

export default function ItemDia({ dia, excluirDia }: ItemDiaProps) {
  const lucro = dia.valorRecebido - dia.gastoCombustivel;
  const dataFormatada = new Date(dia.data + "T00:00:00").toLocaleDateString(
    "pt-BR",
  );
  return (
    <li className="flex justify-between items-center border border-slate-400 rounded-lg text-left p-3 gap-2">
      <div>
        <p>
          {dataFormatada} | {dia.cidade}
        </p>
        <p>
          {dia.km} km | Lucro:{" "}
          <span className={lucro >= 0 ? "text-emerald-700" : "text-red-700"}>
            {lucro.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
        </p>
      </div>
      <button
        className="bg-red-600 text-white rounded-lg px-4 py-2 hover:bg-red-500 cursor-pointer"
        onClick={() => excluirDia(dia.id)}
      >
        Excluir
      </button>
    </li>
  );
}

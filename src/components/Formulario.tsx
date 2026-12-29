import { useState, useEffect } from "react";
import type { Cidade, EntregaDia } from "../type";
import { toast } from "react-toastify";

const normalizar = (texto: string) =>
  texto
    .normalize("NFD") //separa a letra do acento: "ã" vira "a" + "~"
    .replace(/\p{Diacritic}/gu, "") // apaga os acentos
    .toLowerCase() // tudo minúsculo
    .trim(); // tira espaços das pontas

type Props = {
  adicionarDia: (novoDia: EntregaDia) => void;
};
export default function Formulario({ adicionarDia }: Props) {
  const [dadosForm, setDadosForm] = useState({
    cidade: "",
    km: 0,
    data: "",
    gastoCombustivel: 0,
    pacotes: 0,
    valorRecebido: 0,
  });

  const [cidadesSP, setCidadesSP] = useState<Cidade[]>([]);
  const [erroApi, setErroApi] = useState(false);

  useEffect(() => {
    fetch(
      "https://servicodados.ibge.gov.br/api/v1/localidades/estados/SP/municipios",
    )
      .then((r) => r.json())
      .then((dados) => setCidadesSP(dados))
      .catch(() => setErroApi(true));
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const valores1 = e.target.id;

    if (
      valores1 === "km" ||
      valores1 === "gastoCombustivel" ||
      valores1 === "pacotes" ||
      valores1 === "valorRecebido"
    ) {
      setDadosForm({ ...dadosForm, [valores1]: Number(e.target.value) });
    } else {
      setDadosForm({ ...dadosForm, [valores1]: e.target.value });
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (
      dadosForm.cidade === "" ||
      dadosForm.km === 0 ||
      dadosForm.data === "" ||
      dadosForm.gastoCombustivel === 0 ||
      dadosForm.pacotes === 0 ||
      dadosForm.valorRecebido === 0
    ) {
      toast.error("Por favor, preencher o campo!");
      return;
    }
    const cidadeEncontrada = cidadesSP.find(
      (cidade) => normalizar(cidade.nome) === normalizar(dadosForm.cidade),
    );

    if (erroApi) {
      toast.error(
        "NAO FOI POSSIVEL CARREGAR A LISTA DE CIDADES, VERIFIQUE SUA INTERNET E ATUALIZE A PÁGINA",
      );
      return;
    }

    if (!cidadeEncontrada) {
      toast.error(
        "Cidade inválida! Por favor, digite uma cidade válida do Estado São Paulo.",
      );
      return;
    }

    const novoDia = {
      id: crypto.randomUUID(),
      ...dadosForm,
      cidade: cidadeEncontrada.nome,
    };
    adicionarDia(novoDia);
    setDadosForm({
      cidade: "",
      km: 0,
      data: "",
      gastoCombustivel: 0,
      pacotes: 0,
      valorRecebido: 0,
    });
    toast.success("Dia salvo!")
  }

  const hoje = new Date().toLocaleDateString("sv-SE");
  const inputClasses = "border border-slate-400 focus:ring-1 focus:border-indigo-900 focus:outline-none text-center rounded-lg px-3 py-2";

  return (
    <div>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <label htmlFor="cidade">Nome da Cidade: </label>

        <input
          className={inputClasses}
          list="cidadesSP"
          type="text"
          placeholder="Digite o nome de uma cidade"
          id="cidade"
          value={dadosForm.cidade}
          onChange={handleChange}
        />
        <datalist id="cidadesSP">
          {cidadesSP.map((cidade) => (
            <option value={cidade.nome} key={cidade.id} />
          ))}
        </datalist>
        <label htmlFor="km">Quilometragem</label>
        <input
          className={inputClasses}
          type="number"
          placeholder="Digite a quilometragem"
          id="km"
          value={dadosForm.km}
          onChange={handleChange}
        />

        <label htmlFor="data">Data: </label>
        <input
          className={inputClasses}
          type="date"
          min="2025-01-01"
          max={hoje}
          placeholder="Digite a data"
          id="data"
          value={dadosForm.data}
          onChange={handleChange}
        />

        <label htmlFor="gastoCombustivel">Gasto com Combustível: </label>
        <input
          className={inputClasses}
          type="number"
          placeholder="Digite o gasto com combustível"
          id="gastoCombustivel"
          value={dadosForm.gastoCombustivel}
          onChange={handleChange}
        />

        <label htmlFor="pacotes">Pacotes</label>
        <input
          className={inputClasses}
          type="number"
          placeholder="Digite a quantidade de pacotes"
          id="pacotes"
          value={dadosForm.pacotes}
          onChange={handleChange}
        />

        <label htmlFor="valorRecebido">Valor recebido</label>
        <input
          className={inputClasses}
          type="number"
          placeholder="Digite o valor recebido"
          id="valorRecebido"
          value={dadosForm.valorRecebido}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-indigo-900 text-white rounded-lg px-4 py-2 hover:bg-indigo-700 cursor-pointer"
        >
          Salvar dia
        </button>
      </form>
    </div>
  );
}

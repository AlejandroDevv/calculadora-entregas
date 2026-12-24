import { useState, useEffect } from "react";
import type { EntregaDia, Cidade } from "../type";
import ListaDias from "./ListaDias";

const normalizar = (texto: string) =>
  texto
    .normalize("NFD") //separa a letra do acento: "ã" vira "a" + "~"
    .replace(/\p{Diacritic}/gu, "") // apaga os acentos
    .toLowerCase() // tudo minúsculo
    .trim(); // tira espaços das pontas

export default function Formulario() {
  const [dadosForm, setDadosForm] = useState({
    cidade: "",
    km: 0,
    data: "",
    gastoCombustivel: 0,
    pacotes: 0,
    valorRecebido: 0,
  });

  const [dias, setDias] = useState<EntregaDia[]>(() => {
    const salvo = localStorage.getItem("dias");
    return salvo ? JSON.parse(salvo) : [];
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
      alert("Por favor, preencher o campo!");
      return;
    }
    const cidadeEncontrada = cidadesSP.find(
      (cidade) => normalizar(cidade.nome) === normalizar(dadosForm.cidade),
    );

    if(erroApi){
      alert("NAO FOI POSSIVEL CARREGAR A LISTA DE CIDADES, VERIFIQUE SUA INTERNET E ATUALIZE A PÁGINA")
      return
    }

    if (!cidadeEncontrada) {
      alert(
        "Cidade inválida! Por favor, digite uma cidade válida de São Paulo.",
      );
      return;
    }

    const novoDia = {
      id: crypto.randomUUID(),
      ...dadosForm,
      cidade: cidadeEncontrada.nome,
    };
    setDias([...dias, novoDia]);
    setDadosForm({
      cidade: "",
      km: 0,
      data: "",
      gastoCombustivel: 0,
      pacotes: 0,
      valorRecebido: 0,
    });
  }

  function excluirDia(id: string) {
    setDias(dias.filter((dia) => dia.id !== id));
  }

  useEffect(() => {
    localStorage.setItem("dias", JSON.stringify(dias));
  }, [dias]);

  const hoje = new Date().toLocaleDateString("sv-SE");

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="cidade">Nome da Cidade: </label>

        <input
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
          type="number"
          placeholder="Digite a quilometragem"
          id="km"
          value={dadosForm.km}
          onChange={handleChange}
        />

        <label htmlFor="data">Data: </label>
        <input
          type="date"
          max={hoje}
          placeholder="Digite a data"
          id="data"
          value={dadosForm.data}
          onChange={handleChange}
        />

        <label htmlFor="gastoCombustivel">Gasto com Combustível: </label>
        <input
          type="number"
          placeholder="Digite o gasto com combustível"
          id="gastoCombustivel"
          value={dadosForm.gastoCombustivel}
          onChange={handleChange}
        />

        <label htmlFor="pacotes">Pacotes</label>
        <input
          type="number"
          placeholder="Digite a quantidade de pacotes"
          id="pacotes"
          value={dadosForm.pacotes}
          onChange={handleChange}
        />

        <label htmlFor="valorRecebido">Valor recebido</label>
        <input
          type="number"
          placeholder="Digite o valor recebido"
          id="valorRecebido"
          value={dadosForm.valorRecebido}
          onChange={handleChange}
        />

        <button type="submit">Salvar dia</button>
      </form>
      <ListaDias dias={dias} excluirDia={excluirDia} />
    </div>
  );
}

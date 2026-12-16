import { useState, useEffect } from "react";
import type { EntregaDia } from "../type";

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
    const novoDia = {
      id: crypto.randomUUID(),
      ...dadosForm,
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

  useEffect(() => {
    localStorage.setItem("dias", JSON.stringify(dias));
  }, [dias]);

  const lucroTotal = dias.reduce((soma, dia) => {
    return soma + (dia.valorRecebido - dia.gastoCombustivel);
  }, 0);

  console.log(lucroTotal);
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="cidade">Nome da Cidade: </label>

        <input
          type="text"
          placeholder="Digite o nome de uma cidade"
          id="cidade"
          value={dadosForm.cidade}
          onChange={handleChange}
        />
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

      <ul>
        {dias.map((dia) => (
          <li key={dia.id}>
            {dia.data} | {dia.cidade} | {dia.km} km | Lucro: R${" "}
            {(dia.valorRecebido - dia.gastoCombustivel).toFixed(2)}
          </li>
        ))}
      </ul>
      <p>Lucro total: R$ {lucroTotal.toFixed(2)}</p>

      {/* <p>{JSON.stringify(dadosForm)}</p> */}
    </div>
  );
}

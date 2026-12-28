import Formulario from "./components/Formulario";
import { useState, useEffect } from "react";
import type { EntregaDia } from "./type";
import ListaDias from "./components/ListaDias";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [dias, setDias] = useState<EntregaDia[]>(() => {
    const salvo = localStorage.getItem("dias");
    return salvo ? JSON.parse(salvo) : [];
  });

  function excluirDia(id: string) {
    setDias(dias.filter((dia) => dia.id !== id));
    toast.info("Dia excluído!");
  }

  function adicionarDia(novoDia: EntregaDia) {
    setDias([...dias, novoDia]);
  }

  useEffect(() => {
    localStorage.setItem("dias", JSON.stringify(dias));
  }, [dias]);

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-3xl font-bold text-green-600">
        Calculadora de Entregas
      </h1>

      <Formulario adicionarDia={adicionarDia} />
      <ListaDias dias={dias} excluirDia={excluirDia} />
      <ToastContainer />
    </div>
  );
}

export default App;

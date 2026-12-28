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
    <>
      <div className="min-h-screen py-8 px-4">
        <div className="fixed inset-0 -z-10 bg-[url('/fundo-mobile.jpg')] md:bg-[url('/fundo.jpg')] bg-cover bg-center" />

        <div className="max-w-md mx-auto bg-white/30 md:bg-white/70 md:backdrop-blur-md border border-white/60 rounded-2xl shadow-xl p-6 text-indigo-900 font-semibold text-center">
          <h1 className="text-2xl font-bold text-indigo-900 text-center mb-6">
            Calculadora de Entregas
          </h1>

          <Formulario adicionarDia={adicionarDia} />
          <ListaDias dias={dias} excluirDia={excluirDia} />
        </div>
      </div>
      <ToastContainer autoClose={2000} />
    </>
  );
}

export default App;

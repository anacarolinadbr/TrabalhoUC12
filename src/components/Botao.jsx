function Botao({ children, variante = "primary" }) {
  

  let estilo = "";


      if (variante === "primary") {
  estilo = "bg-amarelo text-texto border-2 border-amarelo";
} else if (variante === "btnvermelho") {
  estilo = "bg-vermelho/100 text-texto border-2 border-vermelho/40";
} 

  return (
    <button
      className={`${estilo} px-6 py-3 rounded-lg transition `}
    >
      {children}
    </button>
  );
}

export default Botao;
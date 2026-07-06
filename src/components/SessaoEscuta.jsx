import Botao from "./Botao";
import { sessao } from "../data/conteudo";

function SessaoEscuta() {
  return (
    <section id="sessao"
    className="bg-fundoescuro text-textoBranco py-24">

      <div className="max-w-6xl mx-auto px-8 text-center">

        <h2 className=" text-textoBranco font-display text-5xl mb-6">
            {sessao.mensagem}  
        </h2>

        <p className="text-2xl mb-2">
          {sessao.dia}
        </p>

        <p className="text-xl mb-6">
          {sessao.horario}
        </p>

        <p className="max-w-xl mx-auto mb-10">
          {sessao.texto}
        </p>

       

      </div>

    </section>
  );
}

export default SessaoEscuta;
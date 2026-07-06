import { sobre } from "../data/conteudo";

function Sobre() {
return (
    <section id="sobre" className="max-w-7xl mx-auto px-8 py-24">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        <div>

          <h2 className="font-display text-5xl mb-6">
            {sobre.titulo}
          </h2>

          <p className="text-texto-secundario leading-8">
            {sobre.texto}
          </p>

        </div>

        <div className="bg-gray-500 h-80 rounded-xl flex items-center justify-center">

  <p className="text-white">
    
  </p>

</div>

      </div>

    </section>
  );
}

export default Sobre;

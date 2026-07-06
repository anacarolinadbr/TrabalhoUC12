import CardDisco from "./CardDisco";
import { discos } from "../data/conteudo";

function Catalogo() {

  const mostrarCatalogo = true;

  return (
    <section id="catalogo"
      className="max-w-7xl mx-auto px-8 py-24"
      
    >

      <h2 className="font-display text-5xl mb-12">
        Catálogo em destaque
      </h2>

      {mostrarCatalogo && (

//Para mudar em celuar, tablet e computador
//vai percorrer e cada volta cria o novo card
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {discos.map((disco) => (

            <CardDisco
              key={disco.id}
              album={disco.album}
              artista={disco.artista}
              preco={disco.preco}
            />

          ))}

        </div>

      )}

    </section>
  );

}

export default Catalogo;
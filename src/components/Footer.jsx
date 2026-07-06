import { footer } from "../data/conteudo";

function Footer() {
//cria a data, pega o dia e depois pega só o ano
  const ano = new Date().getFullYear();

  return (

    <footer className="py-10 border-t border-texto-secundario">

      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between gap-6">

        <div>

          <h3 className="font-display text-3xl">
            SELO
          </h3>

          <p>
            selo@gmail.com
          </p>

        </div>

        <div className="flex flex-wrap justify-center gap-8 text-lg">

  <a
    href={footer.instagram}
    target="_blank"
    className="inline-block bg-amarelo text-texto px-4 py-4 rounded transition"
  >
    Instagram
  </a>

  <a
    href={footer.facebook}
    target="_blank"
     className="inline-block bg-amarelo text-texto px-4 py-4 rounded transition"
  >
    Facebook
  </a>

  <a
    href={footer.spotify}
    target="_blank"
    className="inline-block bg-amarelo text-texto px-4 py-4 rounded transition">
      
    Spotify
  </a>

  <a
    href={footer.youtube}
    target="_blank"
    className="inline-block bg-amarelo text-texto px-4 py-4 rounded transition"
  >
    YouTube
  </a>

</div>

        <div>

          {ano}

        </div>

      </div>

    </footer>

  );

}

export default Footer;
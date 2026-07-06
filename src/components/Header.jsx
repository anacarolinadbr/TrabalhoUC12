import logo from "../assets/selo_logo.png";
import { navegacao } from "../data/conteudo";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-fundo-base/90 bg-white/50 border-b border-texto-secundario z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <a href="#inicio">
          <img
            src={logo}
            alt="Logo Selo"
            className="h-15 hover:scale-105 transition " 
          />
        </a>

  <nav className="hidden md:block">

          <ul className="flex gap-8">

     {navegacao.map((item) => (
              <li key={item.nome}>


                <a
                  href={item.link}
                  className="font-medium transition"
        >
                  {item.nome}
                </a>
              </li>
            ))}

 </ul>
        </nav>
      </div>

    </header>
  );
}

export default Header;
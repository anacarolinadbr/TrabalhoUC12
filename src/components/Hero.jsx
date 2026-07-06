import Botao from "./Botao";
import AssinaturaSVG from "./AssinaturaSVG";
import { hero } from "../data/conteudo";

function Hero() {
  return (
    <section id="inicio" className="max-w-7xl mx-auto min-h-screen flex flex-col lg:flex-row items-center justify-between px-8 pt-36 pb-20 gap-16">

     <div className="max-w-xl">

  <span className="inline-block bg-amarelo text-texto px-4 py-2  text-sm font-semibold mb-6">
    {hero.frase1}
  </span>

  <h1 className="font-display text-6xl lg:text-7xl leading-tight mb-6">
    {hero.titulo}
  </h1>

  <p className="text-texto-secundario text-lg leading-8 mb-8">
    {hero.frase}
  </p>

  <div className="flex gap-4 flex-wrap">

    <a href={hero.linkBotao1}>
  <Botao variante="btnvermelho">
    {hero.botao1}
  </Botao  >
</a>

  

  </div>

</div>

      <AssinaturaSVG />

    </section>
  );
}

export default Hero;
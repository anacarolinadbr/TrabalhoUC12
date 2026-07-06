function CardDisco({ album, artista, preco }) {
 return (
    <div className=" rounded-xl overflow-hidden shadow-md transition">


      <div className="bg-gray-500 h-56 rounded-lg mb-4 flex items-center justify-center">
        <p></p>
      </div>

      <h3 className="font-bold text-xl">
        {album}
      </h3>

      <p className="text-texto-secundario">
        {artista}
      </p>

      <p className="inline-block bg-vermelho mt-3 font-bold ">
        {preco}
      </p>

    </div>
  );
}

export default CardDisco;
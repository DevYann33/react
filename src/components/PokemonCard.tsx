interface PokemonProps {
  pokemon: {
    name: string;
    imgSrc?: string;
  }
}



function PokemonCard({ pokemon }: PokemonProps) {

  return <div className="pokemonCard">     
      {pokemon.name}
      {pokemon.imgSrc !== undefined ? (
        <img src={pokemon.imgSrc} alt={pokemon.name} />
      ) : (
        <p>???</p>
      )}      
        </div>
}

export default PokemonCard; 


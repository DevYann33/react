interface PokemonProps {
  pokemon: {
    name: string;
    imgSrc?: string;
  }
}



function PokemonCard({ pokemon }: PokemonProps) {

  return <div>
      <figcaption>
      {pokemon.name}
      {pokemon.imgSrc !== undefined ? (
        <img src={pokemon.imgSrc} alt={pokemon.name} />
      ) : (
        <p>???</p>
      )}
      </figcaption>
        </div>
}

export default PokemonCard; 


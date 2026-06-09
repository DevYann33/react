
function PokemonCard({pokemon}) {

    return <figcaption>
                    {pokemon.name}

                    {pokemon.imgSrc !== undefined ? (
                            <img src={pokemon.imgSrc} alt={pokemon.name} />
                    ) : (
                    <p>???</p>
                    )}
                    
               
            </figcaption>
}

export default PokemonCard;


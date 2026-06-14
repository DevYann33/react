interface Pokemon {
    name: string;
  imgSrc?: string;
}

interface NavBarProps {
  setPokemonActive: (name: string) => void;
  pokemonList: Pokemon[];
}


function NavBar({setPokemonActive ,pokemonList}: NavBarProps) {
  return (
    <nav>
        {pokemonList
        .map((pokemon) => (
            <button 
            // key={pokemon.name}
            type="button" 
            onClick={() => setPokemonActive((pokemon))}>{pokemon.name}</button>
            ))
        }
    </nav>
  );
}

export default NavBar;
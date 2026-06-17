interface Pokemon {
    name: string;
  imgSrc?: string;
}

interface NavBarProps {
  pokemonActive: (name: string) => void;
  setPokemonActive: (name: string) => void;
  pokemonList: Pokemon[];
}


function NavBar({pokemonActive, setPokemonActive ,pokemonList}: NavBarProps) {
  
  {pokemonActive.name === "pikachu" && alert("pika pikachu")};

  return (
    <nav>
      
        {pokemonList
        .map((pokemon) => (
            <button 
            type="button" 
            onClick={() => setPokemonActive((pokemon))}>{pokemon.name}</button>
            ))
        }
    </nav>
    
  );
}

export default NavBar;
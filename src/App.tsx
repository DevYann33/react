import "./App.css";
import { useEffect, useState } from "react";

import PokemonCard from "./components/PokemonCard";
import NavBar from "./components/NavBar";

const pokemonList = [
  {
    name: "bulbasaur",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  },
  {
    name: "mew",
    imgSrc:
      "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/151.png"
  },
  {
    name: "charmander",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
  },
  {
    name: "squirtle",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
  },
  {
    name: "pikachu",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  },
];

function App() {
  const [pokemonActive, setPokemonActive] = useState(pokemonList[0])

  useEffect(
    () => {
      alert("hello pokemon trainer :)")
    },[]
  )

  return (
    <>
      
        <div>
            <NavBar pokemonActive= {pokemonActive} setPokemonActive={setPokemonActive} pokemonList={pokemonList}/>
            <PokemonCard pokemon={pokemonActive}/>
        </div>
    </>
    );
  }


export default App;
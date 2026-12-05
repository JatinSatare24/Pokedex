import Image from "next/image";

export default function Home() {

  const pokeData = [
    {
      id: 0,
      name: 'Bulbasaur',
      characteristics: ['Grass', 'poison'],
    },
    {
      id: 1,
      name: 'Ivysaur',
      characteristics: ['Grass', 'poison'],
    },
    {
      id: 2,
      name: 'Venusaur',
      characteristics: ['Grass', 'poison'],
    },
    {
      id: 3,
      name: 'Charmander',
      characteristics: ['Fire'],
    },
    {
      id: 4,
      name: 'Charmeleon',
      characteristics: ['Fire'],
    },
    {
      id: 5,
      name: 'Charizard',
      characteristics: ['Fire', 'Flying'],
    },
    {
      id: 6,
      name: 'Squirtle',
      characteristics: ['Water'],
    },
    {
      id: 7,
      name: 'Wartortle',
      characteristics: ['Water'],
    },
    {
      id: 8,
      name: 'Blastoise',
      characteristics: ['Water'],
    },
    {
      id: 9,
      name: 'Pikachu',
      characteristics: ['Electric'],
    },

  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-500 to-red-600">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl md:text-6xl font-bold text-center text-white mb-8">Pokedex</h1>
        <input className="block w-full bg-white pr-3 py-2 placeholder-gray-500 pl-10 leading-5 rounded-md 
        focus:outline-none focus:placeholder-gray-400 focus:ring-1
        focus:ring-blue-500 focus:border-red-500 sm:text-sm" type="text" placeholder="Search pokemon..." />
        {pokeData.map((pokemon, idx) => (
          <div key={`${idx}-${pokemon.name}`}>{pokemon.name}</div>
        ))}
      </div>
    </div>

  );
}

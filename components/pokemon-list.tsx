import Image from "next/image"
import { Pokemon } from "@/utils/types"
import PokemonCard from "./pokemon-card"

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-8 gap-6">
            {pokemons.map((pokemon: Pokemon, idx: number) => (

                <PokemonCard key={`${idx}-${pokemon.name}`} {...pokemon} />

            ))}
        </div>)
}

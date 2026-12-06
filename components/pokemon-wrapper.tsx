'use client'

import { useState } from "react"
import PokemonList from "./pokemon-list"
import SearchInput from "./search-input"
import { Pokemon } from "@/utils/types"

export default function PokemonWrapper({ pokemons: initialPokemons }: { pokemons: Pokemon[] }) {

    const [filteredPokemons, setFilteredPokemons] = useState(initialPokemons)

    const handleSearch = (search: string) => {
        const filtered = initialPokemons.filter((pokemon) => (
            pokemon.name.toLowerCase().includes(search.toLowerCase())
        ))

        setFilteredPokemons(filtered)
    }

    return (
        <>
            <SearchInput onSearch={handleSearch} />
            <PokemonList pokemons={filteredPokemons} />
        </>
    )
}
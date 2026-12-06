import { Pokemon } from "@/utils/types";
import Image from "next/image";

const typeColors = {
    normal: 'bg-gray-400',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-400',
    grass: 'bg-green-500',
    ice: 'bg-blue-200',
    fighting: 'bg-red-700',
    poison: 'bg-purple-500',
    ground: 'bg-yellow-600',
    flying: 'bg-indigo-400',
    psychic: 'bg-pink-500',
    bug: 'bg-lime-500',
    rock: 'bg-yellow-800',
    ghost: 'bg-purple-700',
    dragon: 'bg-indigo-700',
    dark: 'bg-gray-800',
    steel: 'bg-gray-500',
    fairy: 'bg-pink-300',
};

export default function PokemonCard({ id, name, imageUrl, types }: Pokemon) {
    return (
        <div className="bg-white rounded-md shadow-lg overflow-hidden transform transition-transofrm hover:scale-105 p-4 text-center">
            <div className="relative aspect-square mb-4">
                <Image src={imageUrl} alt={name} width={250} height={250} className="w-full h-full object-contain"/>
            </div>
            <p className="text-gray-500 text-sm mb-1">#{String(id).padStart(3, '0')}</p>
            <h2 className="text-xl font-bold capitalise mb-3">{name}</h2>
            {/** Pokemon Type */}
            <div>
                {types.map((type) => (
                    <span
                        key={type}
                        className={`px-3 py-1 m-0.5 rounded-full text-white text-sm capitalize ${typeColors[type as keyof typeof typeColors]
                            }`}
                    >
                        {type}
                    </span>
                ))}
            </div>
        </div>
    )
}
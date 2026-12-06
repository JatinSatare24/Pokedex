'use client'

import { useEffect, useState } from "react"
import { SearchIcon } from 'lucide-react';

interface SearchInputProps {
    onSearch: (e: string) => void
}

export default function SearchInput({ onSearch }: SearchInputProps) {

    const [search, setSearch] = useState('')

    useEffect(() => {

        const timeoutId = setTimeout(() => {
            onSearch(search)
        }, 300)

        return () => clearTimeout(timeoutId)

    }, [search, onSearch])

    return (
        <div className="relative max-w-md mx-auto">
           <div className="absolute flex items-center pl-3 left-0 inset-y-0 pointer-events-none"> <SearchIcon className="h-5 w-5 text-gray-400 "/></div>
            <input
                className="block w-full bg-white pr-3 py-2 placeholder-gray-500 pl-10 leading-5 rounded-md 
        focus:outline-none focus:placeholder-gray-400 focus:ring-1
        focus:ring-blue-500 focus:border-red-500 sm:text-sm"
                type="text"
                placeholder="Search pokemon..."
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>

    )
}
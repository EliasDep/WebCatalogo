import { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import './searchbar.css'


export default function SearchBar ({ products, onSearch }) {

    const [query, setQuery] = useState("")

    /*const suggestions = products.filter ((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
    )*/

    const handleChange = (e) => {
        setQuery (e.target.value)
        onSearch (e.target.value)
    }


    return (

        <div className="search-container">

            <div className="search-bar">
            
                <FaSearch className="search-icon" />
            
                <input
                    type="text"
                    placeholder="Buscar productos..."
                    className="search-input"
                    value={query}
                    onChange={handleChange}
                />
            
            </div>

            {/*
            {query && (

                <ul className="suggestions-list">
                    {suggestions.slice(0, 5).map((s) => (
                        <li
                            key={s.id}
                            onClick={() => {
                                setQuery(s.name);
                                onSearch(s.name);
                            }}
                        >
                            {s.name}
                        </li>
                    ))}
                </ul>

            )}
            */}

        </div>

    )

}

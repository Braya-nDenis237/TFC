import { useState } from "react";
import axios from "axios";

export default function SearchBar() {

    const [search, setSearch] = useState("");
    const [results, setResults] = useState([]);

    async function handleSearch(value) {

        setSearch(value);

        if (value.length < 2) {
            setResults([]);
            return;
        }

        try {

            const res = await axios.get("/global-search", {
                params: {
                    search: value,
                },
            });

            setResults(res.data);

        } catch (err) {
            console.log(err);
        }
    }

    return (

        <div className="relative w-96">

            {/* INPUT */}
            <input
                type="text"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Rechercher..."
                className="
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    bg-gray-100
                   
                    
                    dark:bg-gray-800
                    dark:text-white
                    dark:border-gray-700
                    py-2
                    pl-10
                    pr-4
                    shadow-sm
                    focus:ring-2
                    focus:ring-blue-500
                    outline-none
                    transition
                "
            />

            {/* ICON */}
            <span className="absolute left-3 top-2.5 text-gray-400">
                🔍
            </span>

            {/* RESULTS */}
            {results.length > 0 && (

                <div className="
                    absolute
                    top-12
                    left-0
                    w-full
                    bg-white
                    dark:bg-gray-900
                    rounded-xl
                    shadow-lg
                    border
                    dark:border-gray-700
                    z-50
                    overflow-hidden
                ">

                    {results.map((item, index) => (

                        <a
                            key={index}
                            href={item.link}
                            className="
                                block
                                px-4
                                py-3
                                hover:bg-gray-100
                                dark:hover:bg-gray-800
                                border-b
                                dark:border-gray-700
                            "
                        >
                            <p className="font-semibold">
                                {item.title}
                            </p>

                            <p className="text-sm text-gray-500">
                                {item.type}
                            </p>

                        </a>

                    ))}

                </div>

            )}

        </div>

    );
}
import { useEffect, useState } from "react";
import axios from "axios";

export default function useSearch() {
    const [open, setOpen] = useState(false);

    const [search, setSearch] = useState("");

    const [results, setResults] = useState([]);

    const [loading, setLoading] = useState(false);

    const [selectedIndex, setSelectedIndex] = useState(-1);

    useEffect(() => {
        if (results.length > 0) {
            setSelectedIndex(0);
        } else {
            setSelectedIndex(-1);
        }
    }, [results]);

    async function handleSearch(value) {
        setSearch(value);

        if (value.trim().length < 2) {
            setResults([]);
            return;
        }

        try {
            setLoading(true);

            const { data } = await axios.get("/global-search", {
                params: {
                    search: value,
                },
            });

            setResults(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    function openSearch() {
        setOpen(true);
    }

    function closeSearch() {
        setOpen(false);
        setSearch("");
        setResults([]);
    }

    function moveSelection(direction) {
        if (!results.length) return;

        setSelectedIndex((current) => {
            if (direction === "down") {
                return current >= results.length - 1 ? 0 : current + 1;
            }

            return current <= 0 ? results.length - 1 : current - 1;
        });
    }

    function openSelected() {
        if (selectedIndex < 0) return;

        window.location.href = results[selectedIndex].link;
    }

    function clearSearch() {
        setSearch("");
        setResults([]);
        setSelectedIndex(-1);
    }

    useEffect(() => {
        function handleKeyDown(e) {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                openSearch();
            }

            if (e.key === "Escape") {
                closeSearch();
            }

            if (!open) return;

            if (e.key === "ArrowDown") {
                e.preventDefault();
                moveSelection("down");
            }

            if (e.key === "ArrowUp") {
                e.preventDefault();
                moveSelection("up");
            }

            if (e.key === "Enter") {
                e.preventDefault();
                openSelected();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return {
        open,

        search,

        results,

        loading,

        openSearch,

        closeSearch,

        handleSearch,

        selectedIndex,

        moveSelection,

        clearSearch,

        moveSelection,

        openSelected,

        selectedIndex,
    };
}
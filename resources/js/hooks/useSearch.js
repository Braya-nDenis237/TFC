import { useMemo, useState } from "react";

export default function useSearch(data = [], fields = []) {
    const [search, setSearch] = useState("");

    const filtered = useMemo(() => {
        if (!search.trim()) {
            return data;
        }

        const keyword = search.toLowerCase();

        return data.filter((item) =>
            fields.some((field) =>
                String(item[field] ?? "")
                    .toLowerCase()
                    .includes(keyword)
            )
        );
    }, [data, search, fields]);

    function clearSearch() {
        setSearch("");
    }

    return {
        search,
        setSearch,
        clearSearch,
        filtered,
    };
}
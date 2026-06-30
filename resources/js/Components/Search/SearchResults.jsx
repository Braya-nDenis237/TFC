import SearchResultItem from "./SearchResultItem";
import SearchSkeleton from "./SearchSkeleton";
export default function SearchResults({
    loading,
    search,
    results,
    closeSearch,
    selectedIndex,
}) {
    /*
    |--------------------------------------------------------------------------
    | Loading
    |--------------------------------------------------------------------------
    */

    // if (loading) {
    //     return (
    //         <div
    //             className="
    //                 py-12

    //                 text-center

    //                 text-gray-500
    //             "
    //         >
    //             Recherche en cours...
    //         </div>
    //     );
    // }
    if (loading) {
        return <SearchSkeleton />;
    }

    /*
    |--------------------------------------------------------------------------
    | Aucun résultat
    |--------------------------------------------------------------------------
    */

    if (search.length >= 2 && results.length === 0) {
        return (
            <div
                className="
                    py-12

                    text-center

                    text-gray-500
                "
            >
                Aucun résultat trouvé.
            </div>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Résultats
    |--------------------------------------------------------------------------
    */

    return (
        <div
            className="
                max-h-[55vh]
                overflow-y-auto

                divide-y
                divide-gray-100
                dark:divide-gray-800
            "
        >
            {results.map((item, index) => (
                // <SearchResultItem
                //     key={`${item.type}-${item.link}-${index}`}
                //     item={item}
                //     closeSearch={closeSearch}
                // />
                <SearchResultItem
                    key={`${item.type}-${item.link}-${index}`}
                    item={item}
                    index={index}
                    selected={index === selectedIndex}
                    closeSearch={closeSearch}
                />
            ))}
        </div>
    );
}

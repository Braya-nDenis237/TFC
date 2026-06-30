import { useEffect, useState } from "react";
import axios from "axios";

export default function usePhoneSearch() {
    /*
    |--------------------------------------------------------------------------
    | States
    |--------------------------------------------------------------------------
    */

    const [search, setSearch] = useState("");

    const [phone, setPhone] = useState(null);

    const [loading, setLoading] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | Recherche automatique
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (search.length < 5) {
            setPhone(null);
            return;
        }

        setLoading(true);

        const timeout = setTimeout(() => {
            axios
                .get("/phone/search", {
                    params: {
                        search,
                    },
                })
                .then((res) => {
                    setPhone(res.data || null);
                })
                .catch(() => {
                    setPhone(null);
                })
                .finally(() => {
                    setLoading(false);
                });
        }, 250);

        return () => clearTimeout(timeout);
    }, [search]);    /*
    |--------------------------------------------------------------------------
    | Sélectionner un téléphone
    |--------------------------------------------------------------------------
    */

    function selectPhone(phone) {
        setPhone(phone);
    }

    /*
    |--------------------------------------------------------------------------
    | Effacer la recherche
    |--------------------------------------------------------------------------
    */

    function clearPhone() {
        setSearch("");
        setPhone(null);
    }

    /*
    |--------------------------------------------------------------------------
    | Retour
    |--------------------------------------------------------------------------
    */

    return {
        search,
        setSearch,

        phone,
        setPhone,

        loading,

        selectPhone,
        clearPhone,
    };
}
import { useEffect, useState } from "react";
import axios from "axios";

export default function useDemarchage(id) {
    const [demarchage, setDemarchage] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState(null);

    async function load() {
        if (!id) return;

        try {
            setLoading(true);

            const { data } = await axios.get(
                `/demarchages/${id}`
            );

            setDemarchage(data);
        } catch (e) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, [id]);

    return {

        data: demarchage,

        loading,

        error,

        reload: load,
    };
}
import { router } from "@inertiajs/react";

export default function useDelete(baseUrl) {
    function destroy(
        id,
        {
            message = "Voulez-vous vraiment supprimer cet élément ?",
            options = {},
        } = {},
    ) {
        if (!window.confirm(message)) {
            return;
        }

        router.delete(`${baseUrl}/${id}`, options);
    }

    return destroy;
}
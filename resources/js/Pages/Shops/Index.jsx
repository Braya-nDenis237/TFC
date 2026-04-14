import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router } from "@inertiajs/react";

export default function Shops({ shops }) {
    function create() {
        const name = prompt("Nom boutique");
        if (!name) return;

        router.post("/shops", { name });
    }

    function update(shop) {
        const name = prompt("Nouveau nom", shop.name);
        if (!name) return;

        router.put(`/shops/${shop.id}`, { name });
    }

    function destroy(id) {
        if (confirm("Supprimer ?")) {
            router.delete(`/shops/${id}`);
        }
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h2 className="text-xl font-bold mb-4">Boutiques</h2>

                <button
                    onClick={create}
                    className="bg-green-500 text-white px-3 py-1 mb-4"
                >
                    + Ajouter boutique
                </button>

                {shops.map((shop) => (
                    <div key={shop.id} className="border p-3 mb-2">
                        {shop.name}

                        <button
                            onClick={() => update(shop)}
                            className="ml-2 text-blue-500"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => destroy(shop.id)}
                            className="ml-2 text-red-500"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}

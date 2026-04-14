import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router } from "@inertiajs/react";

export default function RepairsIndex({ repairs }) {
    function updateStatus(id) {
        const status = prompt(
            "Nouveau statut ? (pending, in_progress, done, delivered)",
        );

        router.put(`/repairs/${id}`, {
            status,
        });
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h2 className="text-xl font-bold mb-4">Réparations</h2>

                {repairs.map((r) => (
                    <div key={r.id} className="border p-3 mb-2">
                        <p>
                            <b>{r.client_name}</b>
                        </p>
                        <p>{r.device}</p>
                        <p>{r.problem}</p>
                        <p>Statut: {r.status}</p>

                        <button onClick={() => updateStatus(r.id)}>
                            Changer statut
                        </button>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}

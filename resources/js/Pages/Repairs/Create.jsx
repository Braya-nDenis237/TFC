import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";
import { useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        client_name: "",

        phone_number: "",

        device: "",

        problem: "",

        price: "",
    });

    function submit(e) {
        e.preventDefault();

        post("/repairs");
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <PageHeader
                    title="Nouvelle réparation"
                    backUrl="/repairs"
                    breadcrumbs={[
                        {
                            label: "Réparations",
                            href: "/repairs",
                        },
                        {
                            label: "Nouvelle",
                        },
                    ]}
                />

                <form
                    onSubmit={submit}
                    className="
                        mt-6
                        bg-white
                        dark:bg-gray-900
                        rounded-3xl
                        p-8
                        shadow-sm
                        space-y-6
                    "
                >
                    
                    <div>
                        <label>Nom client</label>

                        <input
                            value={data.client_name}
                            onChange={(e) =>
                                setData("client_name", e.target.value)
                            }
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        />

                        {errors.client_name && (
                            <p className="text-red-500">{errors.client_name}</p>
                        )}
                    </div>

                    <div>
                        <label>Téléphone client</label>

                        <input
                            value={data.phone_number}
                            onChange={(e) =>
                                setData("phone_number", e.target.value)
                            }
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        />
                    </div>

                    <div>
                        <label>Appareil</label>

                        <input
                            value={data.device}
                            onChange={(e) => setData("device", e.target.value)}
                            placeholder="
                                Exemple :
                                Samsung A15
                            "
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        />
                    </div>

                    <div>
                        <label>Panne</label>

                        <textarea
                            rows={4}
                            value={data.problem}
                            onChange={(e) => setData("problem", e.target.value)}
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                                resize-none
                            "
                        />
                    </div>

                    <div>
                        <label>Prix estimé</label>

                        <input
                            type="number"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        />
                    </div>

                    <div
                        className="
                            flex
                            justify-end
                        "
                    >
                        <button
                            disabled={processing}
                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                px-6
                                py-3
                                rounded-2xl
                            "
                        >
                            Créer la réparation
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        reference: "",
        // supplier: "",
        arrival_date: "",
        notes: "",
    });

    function submit(e) {
        e.preventDefault();

        post("/arrivals");
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <PageHeader
                    title="Nouvel arrivage"
                    backUrl="/arrivals"
                    breadcrumbs={[
                        {
                            label: "Arrivages",
                            href: "/arrivals",
                        },
                        {
                            label: "Création",
                        },
                    ]}
                />
                <div className="max-w-3xl mx-auto">
                    <div className="mb-8">
                        {/* <h1
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                                transition-colors
                            "
                        >
                            📦 Nouvel arrivage
                        </h1> */}

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-2
                            "
                        >
                            Créez une nouvelle arrivage en remplissant les informations ci-dessous.
                        </p>
                    </div>

                    <div className="                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            shadow-sm
                            p-8
                            transition-all
                            duration-300">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block mb-2 font-semibold                                         text-gray-700
                                        dark:text-gray-300">
                                    Référence
                                </label>

                                <input
                                    value={data.reference}
                                    onChange={(e) =>
                                        setData("reference", e.target.value)
                                    }
                                    className="w-full border rounded-2xl p-3                                         border-gray-300
                                        dark:border-gray-700
                                        bg-white
                                        dark:bg-gray-800
                                        dark:text-white"
                                    placeholder="ARR-2026-001"
                                />

                                {errors.reference && (
                                    <p className="text-red-500 text-sm">
                                        {errors.reference}
                                    </p>
                                )}
                            </div>

                            {/* <div>
                                <label className="block mb-2 font-semibold">
                                    Fournisseur
                                </label>

                                <input
                                    value={data.supplier}
                                    onChange={(e) =>
                                        setData("supplier", e.target.value)
                                    }
                                    className="w-full border rounded-2xl p-3"
                                />
                            </div> */}

                            <div>
                                <label className="block mb-2 font-semibold                                         text-gray-700
                                        dark:text-gray-300">
                                    Date d'arrivage
                                </label>

                                <input
                                    type="date"
                                    value={data.arrival_date}
                                    onChange={(e) =>
                                        setData("arrival_date", e.target.value)
                                    }
                                    className="w-full border rounded-2xl p-3                                        border-gray-300
                                        dark:border-gray-700
                                        bg-white
                                        dark:bg-gray-800
                                        dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-semibold                                         text-gray-700
                                        dark:text-gray-300">
                                    Notes
                                </label>

                                <textarea
                                    rows="4"
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData("notes", e.target.value)
                                    }
                                    className="w-full border rounded-2xl p-3                                         border-gray-300
                                    resize-none
                                        dark:border-gray-700
                                        bg-white
                                        dark:bg-gray-800
                                        dark:text-white"
                                />
                            </div>

                            <button
                                disabled={processing}
                                className="
                                    bg-blue-600
                                    text-white
                                    px-6
                                    py-3
                                    rounded-2xl
                                "
                            >
                                Créer l'arrivage
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

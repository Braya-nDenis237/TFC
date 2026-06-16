import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";
import {
    DollarSign,
    Wrench,
    Package,
    Store,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Truck,
    Tags,
} from "lucide-react";

export default function CreateCategory() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        is_serialized: false,
    });

    /*
    |--------------------------------------------------------------------------
    |  SUBMIT
    |--------------------------------------------------------------------------
    */

    function submit(e) {
        e.preventDefault();

        post("/categories");
    }

    return (
        <AuthenticatedLayout>
            <div
                className="
                    transition-colors
                    duration-300
                    p-6
                "
            >
                <PageHeader
                    title="Nouvelle catégorie"
                    backUrl="/categories"
                    breadcrumbs={[
                        {
                            label: "Catégories",
                            href: "/categories",
                        },
                        {
                            label: "Création",
                        },
                    ]}
                />
                <div className="max-w-2xl mx-auto">
                    {/* HEADER */}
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
                            🏷 Ajouter une catégorie
                        </h1> */}

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-2
                            "
                        >
                            Créez une nouvelle catégorie produit
                        </p>
                    </div>

                    {/* FORM CARD */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            shadow-sm
                            p-8
                            transition-all
                            duration-300
                        "
                    >
                        <form onSubmit={submit} className="space-y-6">
                            {/* NAME */}
                            <div>
                                <label
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-2
                                    "
                                >
                                    Nom de la catégorie
                                </label>

                                <input
                                    className="
                                        w-full
                                        border
                                        border-gray-300
                                        dark:border-gray-700
                                        bg-white
                                        dark:bg-gray-800
                                        dark:text-white
                                        rounded-2xl
                                        p-3
                                        shadow-sm
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        transition-all
                                        duration-300
                                    "
                                    placeholder="Ex: Téléphones, Accessoires..."
                                    value={data.name}
                                    onChange={(e) =>
                                        setData(
                                            "name",
                                            e.target.value.replace(
                                                /[^a-zA-ZÀ-ÿ\s]/g,
                                                "",
                                            ),
                                        )
                                    }
                                />

                                {errors.name && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* SERIALIZED CARD */}
                            <div
                                className="
                                    bg-gray-50
                                    dark:bg-gray-800/50
                                    border
                                    border-gray-200
                                    dark:border-gray-700
                                    rounded-3xl
                                    p-5
                                    transition-all
                                    duration-300
                                "
                            >
                                <label
                                    className="
                                        flex
                                        items-start
                                        gap-4
                                        cursor-pointer
                                    "
                                >
                                    {/* CHECKBOX */}
                                    <input
                                        type="checkbox"
                                        checked={data.is_serialized}
                                        onChange={(e) =>
                                            setData(
                                                "is_serialized",
                                                e.target.checked,
                                            )
                                        }
                                        className="
                                            mt-1
                                            w-5
                                            h-5
                                            rounded
                                            border-gray-300
                                            text-blue-600
                                            focus:ring-blue-500
                                        "
                                    />

                                    {/* CONTENT */}
                                    <div className="flex-1">
                                        <p
                                            className="
                                                font-semibold
                                                text-gray-800
                                                dark:text-white
                                            "
                                        >
                                            Produit avec IMEI (serialisé)
                                        </p>

                                        <p
                                            className="
                                                text-sm
                                                text-gray-500
                                                dark:text-gray-400
                                                mt-1
                                            "
                                        >
                                            Exemple : Téléphones, tablettes,
                                            ordinateurs...
                                        </p>

                                        <div
                                            className="
                                                mt-4
                                                p-4
                                                rounded-2xl
                                                bg-white
                                                dark:bg-gray-900
                                                border
                                                border-gray-200
                                                dark:border-gray-700
                                            "
                                        >
                                            {data.is_serialized ? (
                                                <div>
                                                    <p
                                                        className="
                                                            text-green-600
                                                            dark:text-green-400
                                                            font-semibold
                                                        "
                                                    >
                                                        ✔ Gestion unitaire
                                                    </p>

                                                    <p
                                                        className="
                                                            text-sm
                                                            text-gray-500
                                                            dark:text-gray-400
                                                            mt-1
                                                        "
                                                    >
                                                        Chaque produit aura un
                                                        IMEI ou numéro unique.
                                                    </p>
                                                </div>
                                            ) : (
                                                <div>
                                                    <p
                                                        className="
                                                            text-gray-700
                                                            dark:text-gray-300
                                                            font-semibold
                                                        "
                                                    >
                                                        <Package />
                                                        Gestion par quantité
                                                    </p>

                                                    <p
                                                        className="
                                                            text-sm
                                                            text-gray-500
                                                            dark:text-gray-400
                                                            mt-1
                                                        "
                                                    >
                                                        Exemple : Chargeurs,
                                                        coques, écouteurs...
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </label>
                            </div>

                            {/* ACTIONS */}
                            <div
                                className="
                                    flex
                                    justify-end
                                    items-center
                                    gap-3
                                    pt-4
                                "
                            >
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="
                                        bg-blue-600
                                        hover:bg-blue-700
                                        disabled:bg-blue-400
                                        text-white
                                        px-6
                                        py-3
                                        rounded-2xl
                                        shadow-sm
                                        hover:shadow-lg
                                        transition-all
                                        duration-300
                                        hover:scale-[1.02]
                                        disabled:hover:scale-100
                                    "
                                >
                                    {processing
                                        ? "Création..."
                                        : "Créer catégorie"}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* FOOTER */}
                    <div
                        className="
                            mt-6
                            text-center
                            text-sm
                            text-gray-400
                            dark:text-gray-500
                        "
                    >
                        Les catégories permettent d’organiser les produits et le
                        stock.
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";

export default function EditProduct({ product, categories = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        brand: product.brand || "",
        category_id: product.category_id || "",
    });

    function submit(e) {
        e.preventDefault();

        put(`/products/${product.id}`);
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
                    title={`Modifier ${product.brand}`}
                    backUrl="/products"
                    breadcrumbs={[
                        {
                            label: "Produits",
                            href: "/products",
                        },
                        {
                            label: "Modification",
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
                            ✏️ Modifier produit
                        </h1> */}

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-2
                            "
                        >
                            Modifiez les informations du produit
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
                            {/* BRAND */}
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
                                    Marque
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
                                    placeholder="Ex: Apple, Samsung..."
                                    value={data.brand}
                                    onChange={(e) =>
                                        setData("brand", e.target.value)
                                    }
                                />

                                {errors.brand && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.brand}
                                    </p>
                                )}
                            </div>

                            {/* CATEGORY */}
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
                                    Catégorie
                                </label>

                                <select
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
                                    value={data.category_id}
                                    onChange={(e) =>
                                        setData("category_id", e.target.value)
                                    }
                                >
                                    <option value="">
                                        Choisir une catégorie
                                    </option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.category_id && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.category_id}
                                    </p>
                                )}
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
                                        ? "Mise à jour..."
                                        : "Mettre à jour"}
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
                        Les modifications seront visibles dans le stock et le
                        POS.
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

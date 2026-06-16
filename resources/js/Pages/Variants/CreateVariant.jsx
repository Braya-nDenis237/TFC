import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";

export default function CreateVariant({ products = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        product_id: "",
        model: "",
        color: "",
        storage: "",
        purchase_price: "",
        sale_price: "",
    });

    const selectedProduct = products.find((p) => p.id == data.product_id);
    // console.log(selectedProduct);
    const isSerialized = selectedProduct?.category?.is_serialized === 1;
    const isNonSerialized = selectedProduct?.category?.is_serialized === 0;

    /*
    |--------------------------------------------------------------------------
    | SUBMIT
    |--------------------------------------------------------------------------
    */

    function submit(e) {
        e.preventDefault();

        post("/variants");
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
                    title="Nouvel Variant"
                    backUrl="/variants"
                    breadcrumbs={[
                        {
                            label: "Producits Variants",
                            href: "/variants",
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
                            📱 Ajouter un variant
                        </h1> */}

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-2
                            "
                        >
                            Créez une nouvelle variante produit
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
                            {/* PRODUCT */}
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
                                    Produit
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
                                    value={data.product_id}
                                    onChange={(e) => {
                                        const productId = e.target.value;

                                        setData({
                                            ...data,
                                            product_id: productId,
                                            model: "",
                                            color: "",
                                            storage: "",
                                            purchase_price: "",
                                            sale_price: "",
                                        });
                                    }}
                                >
                                    <option value="">Choisir un produit</option>

                                    {products.map((product) => (
                                        <option
                                            key={product.id}
                                            value={product.id}
                                        >
                                            {product.brand} -{" "}
                                            {product.category?.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.product_id && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.product_id}
                                    </p>
                                )}
                            </div>

                            {/* MODEL */}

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
                                    Modèle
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
                                    // placeholder="Ex: iPhone 13, Galaxy S21..."
                                    placeholder={
                                        isSerialized
                                            ? "Ex: iPhone 13, Galaxy S21"
                                            : "Ex: 25W, AirPods Pro, 1m, 10000mAh "
                                    }
                                    value={data.model}
                                    onChange={(e) =>
                                        setData("model", e.target.value)
                                    }
                                />

                                {errors.model && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.model}
                                    </p>
                                )}
                            </div>

                            {/* COLOR */}
                            {isSerialized && (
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
                                        Couleur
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
                                        placeholder="Ex: Noir, Bleu..."
                                        value={data.color}
                                        onChange={(e) =>
                                            setData("color", e.target.value)
                                        }
                                    />

                                    {errors.color && (
                                        <p
                                            className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                        >
                                            {errors.color}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* STORAGE */}
                            {isSerialized && (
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
                                        Stockage (GB)
                                    </label>

                                    <input
                                        type="number"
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
                                        placeholder="Ex: 64, 128..."
                                        value={data.storage}
                                        onChange={(e) =>
                                            setData("storage", e.target.value)
                                        }
                                    />

                                    {errors.storage && (
                                        <p
                                            className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                        >
                                            {errors.storage}
                                        </p>
                                    )}
                                </div>
                            )}

                            {isNonSerialized && (
                                <>
                                    <div>
                                        <label
                                            className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-2"
                                        >
                                            Prix achat
                                        </label>

                                        <input
                                            type="number"
                                            value={data.purchase_price}
                                            onChange={(e) =>
                                                setData(
                                                    "purchase_price",
                                                    e.target.value,
                                                )
                                            }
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
                                        />

                                        {errors.purchase_price && (
                                            <p className="text-red-500 text-sm">
                                                {errors.purchase_price}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-2"
                                        >
                                            Prix vente
                                        </label>

                                        <input
                                            type="number"
                                            value={data.sale_price}
                                            onChange={(e) =>
                                                setData(
                                                    "sale_price",
                                                    e.target.value,
                                                )
                                            }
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
                                        />

                                        {errors.sale_price && (
                                            <p className="text-red-500 text-sm">
                                                {errors.sale_price}
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}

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
                                        : "Créer variant"}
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
                        Les variants seront disponibles dans le stock et le POS.
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

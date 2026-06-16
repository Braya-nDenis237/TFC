import { useForm, usePage } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";
import { useState } from "react";

export default function EditUser({ user, shops = [] }) {
    /*
    |--------------------------------------------------------------------------
    | AUTH
    |--------------------------------------------------------------------------
    */

    const { auth } = usePage().props;

    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [activeRole, setActiveRole] = useState(user.role);

    /*
    |--------------------------------------------------------------------------
    | FORM
    |--------------------------------------------------------------------------
    */

    const { data, setData, put, processing, errors } = useForm({
        name: user.name || "",
        email: user.email || "",
        role: user.role || "vendeur",
        shop_id: user.shop_id || "",
    });

    /*
    |--------------------------------------------------------------------------
    | SUBMIT
    |--------------------------------------------------------------------------
    */

    function submit(e) {
        e.preventDefault();

        put(`/users/${user.id}`);
    }

    /*
    |--------------------------------------------------------------------------
    | ROLES
    |--------------------------------------------------------------------------
    */

    const roles = [
        {
            value: "vendeur",
            label: "💰 Vendeur",
            color: "green",
        },

        {
            value: "technicien",
            label: "🔧 Technicien",
            color: "purple",
        },

        {
            value: "magasinier",
            label: "📦 Magasinier",
            color: "yellow",
        },

        {
            value: "caissiere",
            label: "🧾 Caissière",
            color: "blue",
        },
    ];

    /*
    |--------------------------------------------------------------------------
    | CHANGE ROLE
    |--------------------------------------------------------------------------
    */

    function selectRole(role) {
        setActiveRole(role);
        setData("role", role);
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
                <div
                    className="
                        max-w-4xl
                        mx-auto
                        space-y-6
                    "
                >
                    <PageHeader
                        title={`Modifier ${user.name}`}
                        backUrl="/users"
                        breadcrumbs={[
                            {
                                label: "utilisateur",
                                href: "/users",
                            },
                            {
                                label: "Modification",
                            },
                        ]}
                    />
                    {/* HEADER */}
                    <div
                        className="
                            flex
                            flex-col
                            md:flex-row
                            justify-between
                            md:items-center
                            gap-4
                        "
                    >
                        <div>
                            {/* <h1
                                className="
                                    text-3xl
                                    font-bold
                                    text-gray-800
                                    dark:text-white
                                "
                            >
                                ✏️ Modifier utilisateur
                            </h1> */}

                            <p
                                className="
                                    text-gray-500
                                    dark:text-gray-400
                                    mt-1
                                "
                            >
                                Modifier les informations et permissions
                                utilisateur
                            </p>
                        </div>

                        {/* USER CARD */}
                        <div
                            className="
                                bg-gradient-to-r
                                from-blue-600
                                to-indigo-700
                                text-white
                                rounded-3xl
                                px-6
                                py-5
                                shadow-lg
                                min-w-[260px]
                            "
                        >
                            <p className="opacity-90">👤 Utilisateur</p>

                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    mt-2
                                "
                            >
                                {user.name}
                            </h2>

                            {/* <p className="mt-2 opacity-90">ID #{user.id}</p> */}
                        </div>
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
                            overflow-hidden
                        "
                    >
                        {/* HEADER */}
                        <div
                            className="
                                p-6
                                border-b
                                border-gray-100
                                dark:border-gray-800
                            "
                        >
                            <h2
                                className="
                                    text-xl
                                    font-bold
                                    text-gray-800
                                    dark:text-white
                                "
                            >
                                Informations utilisateur
                            </h2>
                        </div>

                        {/* FORM */}
                        <form
                            onSubmit={submit}
                            className="
                                p-6
                                space-y-6
                            "
                        >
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
                                    👤 Nom complet
                                </label>

                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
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
                                        px-4
                                        py-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        transition-all
                                    "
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

                            {/* EMAIL */}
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
                                    ✉️ Adresse email
                                </label>

                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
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
                                        px-4
                                        py-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        transition-all
                                    "
                                />

                                {errors.email && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* ROLE */}
                            <div>
                                <label
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-3
                                    "
                                >
                                    🛡️ Rôle utilisateur
                                </label>

                                <div
                                    className="
                                        grid
                                        grid-cols-1
                                        md:grid-cols-2
                                        gap-4
                                    "
                                >
                                    {roles.map((role) => (
                                        <button
                                            key={role.value}
                                            type="button"
                                            onClick={() =>
                                                selectRole(role.value)
                                            }
                                            className={`
                                                    rounded-2xl
                                                    border
                                                    px-5
                                                    py-5
                                                    text-left
                                                    transition-all
                                                    duration-300
                                                    ${
                                                        activeRole ===
                                                        role.value
                                                            ? `
                                                                border-blue-500
                                                                bg-blue-50
                                                                dark:bg-blue-900/20
                                                                shadow-lg
                                                                scale-[1.02]
                                                            `
                                                            : `
                                                                border-gray-300
                                                                dark:border-gray-700
                                                                bg-white
                                                                dark:bg-gray-800
                                                                hover:border-blue-400
                                                            `
                                                    }
                                                `}
                                        >
                                            <p
                                                className="
                                                        text-lg
                                                        font-bold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                            >
                                                {role.label}
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* SHOP */}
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
                                    🏪 Boutique
                                </label>

                                <select
                                    value={data.shop_id}
                                    onChange={(e) =>
                                        setData("shop_id", e.target.value)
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
                                        px-4
                                        py-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        transition-all
                                    "
                                >
                                    <option value="">
                                        Choisir une boutique
                                    </option>

                                    {shops.map((shop) => (
                                        <option key={shop.id} value={shop.id}>
                                            {shop.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.shop_id && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.shop_id}
                                    </p>
                                )}
                            </div>

                            {/* ACTIONS */}
                            {auth.permissions.includes("manage_users") && (
                                <div
                                    className="
                                        flex
                                        justify-end
                                        pt-4
                                    "
                                >
                                    <button
                                        disabled={processing}
                                        className="
                                            bg-blue-600
                                            hover:bg-blue-700
                                            disabled:opacity-50
                                            text-white
                                            px-8
                                            py-3
                                            rounded-2xl
                                            shadow-sm
                                            hover:shadow-lg
                                            transition-all
                                            duration-300
                                            hover:scale-105
                                            font-medium
                                        "
                                    >
                                        {processing
                                            ? "Mise à jour..."
                                            : "✅ Mettre à jour"}
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

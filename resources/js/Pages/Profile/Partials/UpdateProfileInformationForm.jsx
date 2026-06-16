// import InputError from '@/Components/InputError';
// import InputLabel from '@/Components/InputLabel';
// import PrimaryButton from '@/Components/PrimaryButton';
// import TextInput from '@/Components/TextInput';
// import { Transition } from '@headlessui/react';
// import { Link, useForm, usePage } from '@inertiajs/react';

// export default function UpdateProfileInformation({
//     mustVerifyEmail,
//     status,
//     className = '',
// }) {
//     const user = usePage().props.auth.user;

//     const { data, setData, patch, errors, processing, recentlySuccessful } =
//         useForm({
//             name: user.name,
//             email: user.email,
//         });

//     const submit = (e) => {
//         e.preventDefault();

//         patch(route('profile.update'));
//     };

//     return (
//         <section className={className}>
//             <header>
//                 <h2 className="text-lg font-medium text-gray-900">
//                     Profile Information
//                 </h2>

//                 <p className="mt-1 text-sm text-gray-600">
//                     Update your account's profile information and email address.
//                 </p>
//             </header>

//             <form onSubmit={submit} className="mt-6 space-y-6">
//                 <div>
//                     <InputLabel htmlFor="name" value="Name" />

//                     <TextInput
//                         id="name"
//                         className="mt-1 block w-full"
//                         value={data.name}
//                         onChange={(e) => setData('name', e.target.value)}
//                         required
//                         isFocused
//                         autoComplete="name"
//                     />

//                     <InputError className="mt-2" message={errors.name} />
//                 </div>

//                 <div>
//                     <InputLabel htmlFor="email" value="Email" />

//                     <TextInput
//                         id="email"
//                         type="email"
//                         className="mt-1 block w-full"
//                         value={data.email}
//                         onChange={(e) => setData('email', e.target.value)}
//                         required
//                         autoComplete="username"
//                     />

//                     <InputError className="mt-2" message={errors.email} />
//                 </div>

//                 {mustVerifyEmail && user.email_verified_at === null && (
//                     <div>
//                         <p className="mt-2 text-sm text-gray-800">
//                             Your email address is unverified.
//                             <Link
//                                 href={route('verification.send')}
//                                 method="post"
//                                 as="button"
//                                 className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                             >
//                                 Click here to re-send the verification email.
//                             </Link>
//                         </p>

//                         {status === 'verification-link-sent' && (
//                             <div className="mt-2 text-sm font-medium text-green-600">
//                                 A new verification link has been sent to your
//                                 email address.
//                             </div>
//                         )}
//                     </div>
//                 )}

//                 <div className="flex items-center gap-4">
//                     <PrimaryButton disabled={processing}>Save</PrimaryButton>

//                     <Transition
//                         show={recentlySuccessful}
//                         enter="transition ease-in-out"
//                         enterFrom="opacity-0"
//                         leave="transition ease-in-out"
//                         leaveTo="opacity-0"
//                     >
//                         <p className="text-sm text-gray-600">
//                             Saved.
//                         </p>
//                     </Transition>
//                 </div>
//             </form>
//         </section>
//     );
// }

import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";

import { Transition } from "@headlessui/react";
import { Link, useForm, usePage } from "@inertiajs/react";

import { useState } from "react";

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = "",
}) {
    /*
    |--------------------------------------------------------------------------
    | USER
    |--------------------------------------------------------------------------
    */

    const user = usePage().props.auth.user;

    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [preview, setPreview] = useState(null);

    /*
    |--------------------------------------------------------------------------
    | FORM
    |--------------------------------------------------------------------------
    */

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name || "",
            email: user.email || "",
            avatar: null,
        });

    /*
    |--------------------------------------------------------------------------
    | SUBMIT
    |--------------------------------------------------------------------------
    */

    const submit = (e) => {
        e.preventDefault();

        patch(route("profile.update"), {
            forceFormData: true,
        });
    };

    /*
    |--------------------------------------------------------------------------
    | IMAGE PREVIEW
    |--------------------------------------------------------------------------
    */

    function handleAvatar(e) {
        const file = e.target.files[0];

        if (!file) return;

        setData("avatar", file);

        setPreview(URL.createObjectURL(file));
    }

    return (
        <section
            className={`
                bg-white
                dark:bg-gray-900
                border
                border-gray-200
                dark:border-gray-800
                rounded-3xl
                shadow-sm
                overflow-hidden
                ${className}
            `}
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
                <div
                    className="
                        flex
                        flex-col
                        md:flex-row
                        md:items-center
                        justify-between
                        gap-5
                    "
                >
                    <div>
                        <h2
                            className="
                                text-2xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            👤 Informations profil
                        </h2>

                        <p
                            className="
                                mt-2
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Modifier les informations de votre compte
                        </p>
                    </div>

                    {/* PROFILE CARD */}
                    <div
                        className="
                            flex
                            items-center
                            gap-4
                        "
                    >
                        <div
                            className="
                                h-16
                                w-16
                                rounded-2xl
                                overflow-hidden
                                bg-blue-100
                                dark:bg-blue-900/30
                                flex
                                items-center
                                justify-center
                                text-2xl
                                font-bold
                                text-blue-600
                                dark:text-blue-400
                            "
                        >
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="avatar"
                                    className="
                                        h-full
                                        w-full
                                        object-cover
                                    "
                                />
                            ) : (
                                user.name?.charAt(0)
                            )}
                        </div>

                        <div>
                            <h3
                                className="
                                    font-bold
                                    text-gray-800
                                    dark:text-white
                                "
                            >
                                {user.name}
                            </h3>

                            <p
                                className="
                                    text-sm
                                    text-gray-500
                                    dark:text-gray-400
                                "
                            >
                                {user.email}
                            </p>
                        </div>
                    </div>
                </div>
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
                    <InputLabel htmlFor="name" value="Nom complet" />

                    <TextInput
                        id="name"
                        className="
                            mt-2
                            block
                            w-full
                            rounded-2xl
                            border-gray-300
                            dark:border-gray-700
                            dark:bg-gray-800
                            dark:text-white
                            focus:ring-blue-500
                            focus:border-blue-500
                        "
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />

                    <InputError className="mt-2" message={errors.name} />
                </div>

                {/* EMAIL */}
                <div>
                    <InputLabel htmlFor="email" value="Adresse email" />

                    <TextInput
                        id="email"
                        type="email"
                        className="
                            mt-2
                            block
                            w-full
                            rounded-2xl
                            border-gray-300
                            dark:border-gray-700
                            dark:bg-gray-800
                            dark:text-white
                            focus:ring-blue-500
                            focus:border-blue-500
                        "
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                        autoComplete="username"
                    />

                    <InputError className="mt-2" message={errors.email} />
                </div>

                {/* EMAIL VERIFICATION */}
                {mustVerifyEmail && user.email_verified_at === null && (
                    <div
                        className="
                            bg-yellow-50
                            dark:bg-yellow-900/20
                            border
                            border-yellow-200
                            dark:border-yellow-800
                            rounded-2xl
                            p-5
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-yellow-700
                                dark:text-yellow-300
                            "
                        >
                            ⚠️ Votre adresse email n’est pas vérifiée.
                        </p>

                        <Link
                            href={route("verification.send")}
                            method="post"
                            as="button"
                            className="
                                mt-3
                                text-sm
                                underline
                                text-yellow-800
                                dark:text-yellow-200
                                hover:opacity-80
                            "
                        >
                            Renvoyer l’email de vérification
                        </Link>

                        {status === "verification-link-sent" && (
                            <div
                                className="
                                    mt-3
                                    text-sm
                                    font-medium
                                    text-green-600
                                    dark:text-green-400
                                "
                            >
                                ✅ Nouveau lien envoyé.
                            </div>
                        )}
                    </div>
                )}

                {/* ACTIONS */}
                <div
                    className="
                        flex
                        items-center
                        gap-4
                        pt-4
                    "
                >
                    <PrimaryButton
                        disabled={processing}
                        className="
                            rounded-2xl
                            px-6
                            py-3
                            bg-blue-600
                            hover:bg-blue-700
                            transition-all
                            duration-300
                        "
                    >
                        {processing ? "Sauvegarde..." : "💾 Sauvegarder"}
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out duration-300"
                        enterFrom="opacity-0 scale-95"
                        enterTo="opacity-100 scale-100"
                        leave="transition ease-in-out duration-300"
                        leaveFrom="opacity-100 scale-100"
                        leaveTo="opacity-0 scale-95"
                    >
                        <p
                            className="
                                text-sm
                                font-medium
                                text-green-600
                                dark:text-green-400
                            "
                        >
                            ✅ Profil mis à jour
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}

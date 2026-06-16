// import InputError from '@/Components/InputError';
// import InputLabel from '@/Components/InputLabel';
// import PrimaryButton from '@/Components/PrimaryButton';
// import TextInput from '@/Components/TextInput';
// import { Transition } from '@headlessui/react';
// import { useForm } from '@inertiajs/react';
// import { useRef } from 'react';

// export default function UpdatePasswordForm({ className = '' }) {
//     const passwordInput = useRef();
//     const currentPasswordInput = useRef();

//     const {
//         data,
//         setData,
//         errors,
//         put,
//         reset,
//         processing,
//         recentlySuccessful,
//     } = useForm({
//         current_password: '',
//         password: '',
//         password_confirmation: '',
//     });

//     const updatePassword = (e) => {
//         e.preventDefault();

//         put(route('password.update'), {
//             preserveScroll: true,
//             onSuccess: () => reset(),
//             onError: (errors) => {
//                 if (errors.password) {
//                     reset('password', 'password_confirmation');
//                     passwordInput.current.focus();
//                 }

//                 if (errors.current_password) {
//                     reset('current_password');
//                     currentPasswordInput.current.focus();
//                 }
//             },
//         });
//     };

//     return (
//         <section className={className}>
//             <header>
//                 <h2 className="text-lg font-medium text-gray-900">
//                     Update Password
//                 </h2>

//                 <p className="mt-1 text-sm text-gray-600">
//                     Ensure your account is using a long, random password to stay
//                     secure.
//                 </p>
//             </header>

//             <form onSubmit={updatePassword} className="mt-6 space-y-6">
//                 <div>
//                     <InputLabel
//                         htmlFor="current_password"
//                         value="Current Password"
//                     />

//                     <TextInput
//                         id="current_password"
//                         ref={currentPasswordInput}
//                         value={data.current_password}
//                         onChange={(e) =>
//                             setData('current_password', e.target.value)
//                         }
//                         type="password"
//                         className="mt-1 block w-full"
//                         autoComplete="current-password"
//                     />

//                     <InputError
//                         message={errors.current_password}
//                         className="mt-2"
//                     />
//                 </div>

//                 <div>
//                     <InputLabel htmlFor="password" value="New Password" />

//                     <TextInput
//                         id="password"
//                         ref={passwordInput}
//                         value={data.password}
//                         onChange={(e) => setData('password', e.target.value)}
//                         type="password"
//                         className="mt-1 block w-full"
//                         autoComplete="new-password"
//                     />

//                     <InputError message={errors.password} className="mt-2" />
//                 </div>

//                 <div>
//                     <InputLabel
//                         htmlFor="password_confirmation"
//                         value="Confirm Password"
//                     />

//                     <TextInput
//                         id="password_confirmation"
//                         value={data.password_confirmation}
//                         onChange={(e) =>
//                             setData('password_confirmation', e.target.value)
//                         }
//                         type="password"
//                         className="mt-1 block w-full"
//                         autoComplete="new-password"
//                     />

//                     <InputError
//                         message={errors.password_confirmation}
//                         className="mt-2"
//                     />
//                 </div>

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
import { useForm } from "@inertiajs/react";

import { useRef, useState } from "react";

export default function UpdatePasswordForm({ className = "" }) {
    /*
    |--------------------------------------------------------------------------
    | REFS
    |--------------------------------------------------------------------------
    */

    const passwordInput = useRef();

    const currentPasswordInput = useRef();

    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [showCurrent, setShowCurrent] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirm, setShowConfirm] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | FORM
    |--------------------------------------------------------------------------
    */

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    /*
    |--------------------------------------------------------------------------
    | UPDATE PASSWORD
    |--------------------------------------------------------------------------
    */

    const updatePassword = (e) => {
        e.preventDefault();

        put(route("password.update"), {
            preserveScroll: true,

            onSuccess: () => reset(),

            onError: (errors) => {
                if (errors.password) {
                    reset("password", "password_confirmation");

                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset("current_password");

                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    /*
    |--------------------------------------------------------------------------
    | PASSWORD STRENGTH
    |--------------------------------------------------------------------------
    */

    const strength =
        data.password.length >= 12
            ? "Fort"
            : data.password.length >= 8
              ? "Moyen"
              : data.password.length > 0
                ? "Faible"
                : "";

    const strengthColor =
        strength === "Fort"
            ? "text-green-500"
            : strength === "Moyen"
              ? "text-yellow-500"
              : "text-red-500";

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
                            🔐 Modifier mot de passe
                        </h2>

                        <p
                            className="
                                mt-2
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Utilisez un mot de passe sécurisé pour protéger
                            votre compte
                        </p>
                    </div>

                    {/* SECURITY CARD */}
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
                        "
                    >
                        <p className="opacity-90">🛡 Sécurité compte</p>

                        <h2
                            className="
                                text-2xl
                                font-bold
                                mt-2
                            "
                        >
                            Protection active
                        </h2>
                    </div>
                </div>
            </div>

            {/* FORM */}
            <form
                onSubmit={updatePassword}
                className="
                    p-6
                    space-y-6
                "
            >
                {/* CURRENT PASSWORD */}
                <div>
                    <InputLabel
                        htmlFor="current_password"
                        value="Mot de passe actuel"
                    />

                    <div className="relative">
                        <TextInput
                            id="current_password"
                            ref={currentPasswordInput}
                            value={data.current_password}
                            onChange={(e) =>
                                setData("current_password", e.target.value)
                            }
                            type={showCurrent ? "text" : "password"}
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
                                pr-14
                            "
                            autoComplete="current-password"
                        />

                        <button
                            type="button"
                            onClick={() => setShowCurrent(!showCurrent)}
                            className="
                                absolute
                                right-4
                                top-2
                                text-gray-500
                            "
                        >
                            {showCurrent ? "🙈" : "👁️"}
                        </button>
                    </div>

                    <InputError
                        message={errors.current_password}
                        className="mt-2"
                    />
                </div>

                {/* NEW PASSWORD */}
                <div>
                    <div
                        className="
                            flex
                            justify-between
                            items-center
                            mb-2
                        "
                    >
                        <InputLabel
                            htmlFor="password"
                            value="Nouveau mot de passe"
                        />

                        {strength && (
                            <span
                                className={`
                                    text-sm
                                    font-semibold
                                    ${strengthColor}
                                `}
                            >
                                {strength}
                            </span>
                        )}
                    </div>

                    <div className="relative">
                        <TextInput
                            id="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            type={showPassword ? "text" : "password"}
                            className="
                                mt-1
                                block
                                w-full
                                rounded-2xl
                                border-gray-300
                                dark:border-gray-700
                                dark:bg-gray-800
                                dark:text-white
                                focus:ring-blue-500
                                focus:border-blue-500
                                pr-14
                            "
                            autoComplete="new-password"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="
                                absolute
                                right-4
                                top-2
                                text-gray-500
                            "
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </button>
                    </div>

                    {/* STRENGTH BAR */}
                    {data.password && (
                        <div
                            className="
                                mt-3
                                h-2
                                rounded-full
                                bg-gray-200
                                dark:bg-gray-700
                                overflow-hidden
                            "
                        >
                            <div
                                className={`
                                    h-full
                                    transition-all
                                    duration-300
                                    ${
                                        strength === "Fort"
                                            ? "bg-green-500 w-full"
                                            : strength === "Moyen"
                                              ? "bg-yellow-500 w-2/3"
                                              : "bg-red-500 w-1/3"
                                    }
                                `}
                            ></div>
                        </div>
                    )}

                    <InputError message={errors.password} className="mt-2" />
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirmation mot de passe"
                    />

                    <div className="relative">
                        <TextInput
                            id="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                            type={showConfirm ? "text" : "password"}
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
                                pr-14
                            "
                            autoComplete="new-password"
                        />

                        <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="
                                absolute
                                right-4
                                top-2
                                text-gray-500
                            "
                        >
                            {showConfirm ? "🙈" : "👁️"}
                        </button>
                    </div>

                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                {/* SECURITY TIPS */}
                <div
                    className="
                        bg-blue-50
                        dark:bg-blue-900/20
                        border
                        border-blue-200
                        dark:border-blue-800
                        rounded-2xl
                        p-5
                    "
                >
                    <h3
                        className="
                            font-bold
                            text-blue-700
                            dark:text-blue-300
                            mb-3
                        "
                    >
                        🛡 Conseils sécurité
                    </h3>

                    <ul
                        className="
                            text-sm
                            text-blue-600
                            dark:text-blue-400
                            space-y-2
                        "
                    >
                        <li>• Utiliser au moins 8 caractères</li>

                        <li>• Mélanger lettres, chiffres et symboles</li>

                        <li>• Éviter les mots simples</li>

                        <li>• Ne jamais partager votre mot de passe</li>
                    </ul>
                </div>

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
                        {processing ? "Mise à jour..." : "🔐 Mettre à jour"}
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
                            ✅ Mot de passe mis à jour
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}

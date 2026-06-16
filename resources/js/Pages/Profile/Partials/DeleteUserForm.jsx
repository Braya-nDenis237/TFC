// import DangerButton from '@/Components/DangerButton';
// import InputError from '@/Components/InputError';
// import InputLabel from '@/Components/InputLabel';
// import Modal from '@/Components/Modal';
// import SecondaryButton from '@/Components/SecondaryButton';
// import TextInput from '@/Components/TextInput';
// import { useForm } from '@inertiajs/react';
// import { useRef, useState } from 'react';

// export default function DeleteUserForm({ className = '' }) {
//     const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
//     const passwordInput = useRef();

//     const {
//         data,
//         setData,
//         delete: destroy,
//         processing,
//         reset,
//         errors,
//         clearErrors,
//     } = useForm({
//         password: '',
//     });

//     const confirmUserDeletion = () => {
//         setConfirmingUserDeletion(true);
//     };

//     const deleteUser = (e) => {
//         e.preventDefault();

//         destroy(route('profile.destroy'), {
//             preserveScroll: true,
//             onSuccess: () => closeModal(),
//             onError: () => passwordInput.current.focus(),
//             onFinish: () => reset(),
//         });
//     };

//     const closeModal = () => {
//         setConfirmingUserDeletion(false);

//         clearErrors();
//         reset();
//     };

//     return (
//         <section className={`space-y-6 ${className}`}>
//             <header>
//                 <h2 className="text-lg font-medium text-gray-900">
//                     Delete Account
//                 </h2>

//                 <p className="mt-1 text-sm text-gray-600">
//                     Once your account is deleted, all of its resources and data
//                     will be permanently deleted. Before deleting your account,
//                     please download any data or information that you wish to
//                     retain.
//                 </p>
//             </header>

//             <DangerButton onClick={confirmUserDeletion}>
//                 Delete Account
//             </DangerButton>

//             <Modal show={confirmingUserDeletion} onClose={closeModal}>
//                 <form onSubmit={deleteUser} className="p-6">
//                     <h2 className="text-lg font-medium text-gray-900">
//                         Are you sure you want to delete your account?
//                     </h2>

//                     <p className="mt-1 text-sm text-gray-600">
//                         Once your account is deleted, all of its resources and
//                         data will be permanently deleted. Please enter your
//                         password to confirm you would like to permanently delete
//                         your account.
//                     </p>

//                     <div className="mt-6">
//                         <InputLabel
//                             htmlFor="password"
//                             value="Password"
//                             className="sr-only"
//                         />

//                         <TextInput
//                             id="password"
//                             type="password"
//                             name="password"
//                             ref={passwordInput}
//                             value={data.password}
//                             onChange={(e) =>
//                                 setData('password', e.target.value)
//                             }
//                             className="mt-1 block w-3/4"
//                             isFocused
//                             placeholder="Password"
//                         />

//                         <InputError
//                             message={errors.password}
//                             className="mt-2"
//                         />
//                     </div>

//                     <div className="mt-6 flex justify-end">
//                         <SecondaryButton onClick={closeModal}>
//                             Cancel
//                         </SecondaryButton>

//                         <DangerButton className="ms-3" disabled={processing}>
//                             Delete Account
//                         </DangerButton>
//                     </div>
//                 </form>
//             </Modal>
//         </section>
//     );
// }

import DangerButton from "@/Components/DangerButton";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import Modal from "@/Components/Modal";
import SecondaryButton from "@/Components/SecondaryButton";
import TextInput from "@/Components/TextInput";

import { useForm } from "@inertiajs/react";

import { useRef, useState } from "react";

export default function DeleteUserForm({ className = "" }) {
    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const passwordInput = useRef();

    /*
    |--------------------------------------------------------------------------
    | FORM
    |--------------------------------------------------------------------------
    */

    const {
        data,
        setData,

        delete: destroy,

        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: "",
    });

    /*
    |--------------------------------------------------------------------------
    | OPEN MODAL
    |--------------------------------------------------------------------------
    */

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    /*
    |--------------------------------------------------------------------------
    | DELETE USER
    |--------------------------------------------------------------------------
    */

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route("profile.destroy"), {
            preserveScroll: true,

            onSuccess: () => closeModal(),

            onError: () => passwordInput.current.focus(),

            onFinish: () => reset(),
        });
    };

    /*
    |--------------------------------------------------------------------------
    | CLOSE MODAL
    |--------------------------------------------------------------------------
    */

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        clearErrors();

        reset();
    };

    return (
        <section
            className={`
                bg-white
                dark:bg-gray-900
                border
                border-red-200
                dark:border-red-900/40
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
                    border-red-100
                    dark:border-red-900/30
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
                                text-red-600
                                dark:text-red-400
                            "
                        >
                            🗑 Supprimer le compte
                        </h2>

                        <p
                            className="
                                mt-2
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                                max-w-2xl
                            "
                        >
                            Cette action est irréversible. Toutes vos données,
                            ventes, statistiques, paramètres et activités seront
                            définitivement supprimés.
                        </p>
                    </div>

                    {/* WARNING CARD */}
                    <div
                        className="
                            bg-gradient-to-r
                            from-red-600
                            to-red-700
                            text-white
                            rounded-3xl
                            px-6
                            py-5
                            shadow-lg
                        "
                    >
                        <p className="opacity-90">⚠️ Zone critique</p>

                        <h2
                            className="
                                text-2xl
                                font-bold
                                mt-2
                            "
                        >
                            Action irréversible
                        </h2>
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="p-6">
                {/* WARNING BOX */}
                <div
                    className="
                        bg-red-50
                        dark:bg-red-900/20
                        border
                        border-red-200
                        dark:border-red-800
                        rounded-2xl
                        p-5
                        mb-6
                    "
                >
                    <h3
                        className="
                            text-red-700
                            dark:text-red-400
                            font-bold
                            mb-3
                            flex
                            items-center
                            gap-2
                        "
                    >
                        ⚠️ Avant de continuer
                    </h3>

                    <ul
                        className="
                            text-sm
                            text-red-600
                            dark:text-red-300
                            space-y-2
                        "
                    >
                        <li>• Toutes vos données seront supprimées</li>

                        <li>• Cette action ne peut pas être annulée</li>

                        <li>• Les historiques et statistiques seront perdus</li>

                        <li>• Vous devrez recréer un compte</li>
                    </ul>
                </div>

                {/* DELETE BUTTON */}
                <DangerButton
                    onClick={confirmUserDeletion}
                    className="
                        rounded-2xl
                        px-6
                        py-3
                        bg-red-600
                        hover:bg-red-700
                        transition-all
                        duration-300
                    "
                >
                    🗑 Supprimer définitivement
                </DangerButton>
            </div>

            {/* MODAL */}
            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form
                    onSubmit={deleteUser}
                    className="
                        p-8
                        bg-white
                        dark:bg-gray-900
                    "
                >
                    {/* ICON */}
                    <div
                        className="
                            h-20
                            w-20
                            rounded-full
                            bg-red-100
                            dark:bg-red-900/30
                            flex
                            items-center
                            justify-center
                            text-4xl
                            mx-auto
                            mb-6
                        "
                    >
                        ⚠️
                    </div>

                    {/* TITLE */}
                    <h2
                        className="
                            text-2xl
                            font-bold
                            text-center
                            text-gray-800
                            dark:text-white
                        "
                    >
                        Confirmer suppression
                    </h2>

                    <p
                        className="
                            mt-4
                            text-sm
                            text-center
                            text-gray-500
                            dark:text-gray-400
                            leading-relaxed
                        "
                    >
                        Entrez votre mot de passe pour confirmer la suppression
                        définitive de votre compte.
                    </p>

                    {/* PASSWORD */}
                    <div className="mt-8">
                        <InputLabel
                            htmlFor="password"
                            value="Mot de passe"
                            className="
                                dark:text-gray-300
                            "
                        />

                        <div className="relative">
                            <TextInput
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                ref={passwordInput}
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                className="
                                    mt-2
                                    block
                                    w-full
                                    rounded-2xl
                                    border-gray-300
                                    dark:border-gray-700
                                    dark:bg-gray-800
                                    dark:text-white
                                    pr-14
                                "
                                isFocused
                                placeholder="••••••••"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="
                                    absolute
                                    right-4
                                    top-5
                                    text-gray-500
                                "
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </button>
                        </div>

                        <InputError
                            message={errors.password}
                            className="mt-2"
                        />
                    </div>

                    {/* ACTIONS */}
                    <div
                        className="
                            mt-8
                            flex
                            justify-end
                            gap-3
                        "
                    >
                        <SecondaryButton
                            onClick={closeModal}
                            className="
                                rounded-2xl
                                px-5
                                py-2
                            "
                        >
                            Annuler
                        </SecondaryButton>

                        <DangerButton
                            className="
                                rounded-2xl
                                px-5
                                py-2
                                bg-red-600
                                hover:bg-red-700
                                transition-all
                                duration-300
                            "
                            disabled={processing}
                        >
                            {processing ? "Suppression..." : "🗑 Confirmer"}
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}

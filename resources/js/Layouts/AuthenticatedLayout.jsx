// import Dropdown from "@/Components/Dropdown";
// import NavLink from "@/Components/NavLink";
// import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
// import { Link, usePage } from "@inertiajs/react";
// import { useState, useEffect } from "react";
// import SearchBar from "@/Components/SearchBar";
// import getSidebarGroups from "@/config/sidebar";
// import {
//     Users,
//     Package,
//     Package2,
//     PackagePlus,
//     Smartphone,
//     Boxes,
//     ShoppingCart,
//     Wrench,
//     Store,
//     BarChart3,
//     ClipboardList,
//     Shield,
//     Settings,
//     ChevronDown,
//     Truck,
//     Layers3,
//     BoxesIcon,
//     GitBranch,
//     PackageOpenIcon,
//     Activity,
//     Receipt,
//     UserStar,
// } from "lucide-react";

// export default function AuthenticatedLayout({ children }) {
//     const user = usePage().props.auth.user;
//     const currentUrl = usePage().url;
//     const [showingNavigationDropdown, setShowingNavigationDropdown] =
//         useState(false);

//     const roles = usePage().props.roles || [];

//     const isAdmin = roles.includes("admin");
//     const isCaissiere = roles.includes("caissiere");
//     const isVendeur = roles.includes("vendeur");
//     const isMagasinier = roles.includes("magasinier");
//     const isTechnicien = roles.includes("technicien");

//     const [darkMode, setDarkMode] = useState(
//         localStorage.getItem("theme") === "dark",
//     );

//     useEffect(() => {
//         if (darkMode) {
//             document.documentElement.classList.add("dark");
//             localStorage.setItem("theme", "dark");
//         } else {
//             document.documentElement.classList.remove("dark");
//             localStorage.setItem("theme", "light");
//         }
//     }, [darkMode]);

//     function isActive(module) {
//         if (!module.activePatterns) {
//             return currentUrl === module.link;
//         }

//         return module.activePatterns.some((pattern) => {
//             // exact route
//             if (pattern.exact) {
//                 return currentUrl === pattern.path;
//             }

//             // children allowed
//             return currentUrl.startsWith(pattern.path);
//         });
//     }

//     const moduleGroups = [
//         {
//             title: "Gestion Produits",
//             icon: <BoxesIcon size={22} />,
//             modules: [
//                 (isAdmin || isMagasinier) && {
//                     name: "Catégories",
//                     link: "/categories",
//                     activePatterns: [{ path: "/categories"}],
//                     icon: <Package size={20} />,
//                 },

//                 (isAdmin || isMagasinier) && {
//                     name: "Arrivages",
//                     link: "/arrivals",
//                     activePatterns: [{ path: "/arrivals"}],
//                     icon: <PackagePlus size={20} />,
//                 },

//                 {
//                     name: "Produits",
//                     link: "/products",
//                     activePatterns: [{ path: "/products"}],
//                     icon: <Package2 size={20} />,
//                 },

//                 {
//                     name: "Produits Variants",
//                     link: "/variants",
//                     activePatterns: [{ path: "/variants"}],
//                     icon: <Layers3 size={20} />,
//                 },

//                 {
//                     name: "Téléphones",
//                     link: "/phones",
//                     activePatterns: [{ path: "/phones"}],
//                     icon: <Smartphone size={20} />,
//                 },

//                 (isAdmin || isMagasinier) && {
//                     name: "Inventaire Téléphones",
//                     link: "/phone-inventory",
//                     activePatterns: [{ path: "/phone-inventory"}],
//                     icon: <ClipboardList size={20} />,
//                 },

//                 {
//                     name: "Historique Téléphones",
//                     link: "/phone-movements",
//                     activePatterns: [{ path: "/phone-movements"}],
//                     icon: <Activity size={20} />,
//                 },

//                 (isAdmin || isMagasinier) && {
//                     name: "Stock",
//                     link: "/stock",
//                     activePatterns: [{ path: "/stock"}],
//                     icon: <PackageOpenIcon size={20} />,
//                 },

//             ].filter(Boolean),
//         },

//         {
//             title: "Ventes & Caisse",
//             icon: <Receipt size={22} />,
//             modules: [
//                 (isAdmin || isCaissiere || isVendeur) && {
//                     name: "POS",
//                     link: "/pos",
//                     activePatterns: [{ path: "/pos"}],
//                     icon: <ShoppingCart size={20} />,
//                 },

//                 (isAdmin || isCaissiere || isVendeur) && {
//                     name: "Démarchages",
//                     link: "/demarchages",
//                     activePatterns: [{ path: "/demarchages"}],
//                     icon: <UserStar size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Vendeurs",
//                     link: "/leaderboard",
//                     activePatterns: [{ path: "/leaderboard"}],
//                     icon: <ClipboardList size={20} />,
//                 },

//                 (isAdmin || isCaissiere) && {
//                     name: "Ventes",
//                     link: "/invoices",
//                     activePatterns: [{ path: "/invoices"}],
//                     icon: <ClipboardList size={20} />,
//                 },
//             ].filter(Boolean),
//         },

//         {
//             title: "Réparations",
//             icon: <Wrench size={22} />,
//             modules: [
//                 (isAdmin || isTechnicien) && {
//                     name: "Réparations",
//                     link: "/repairs",
//                     activePatterns: [{ path: "/repairs"}],
//                     icon: <Wrench size={20} />,
//                 },
//             ].filter(Boolean),
//         },

//         {
//             title: "Administration",
//             icon: <Store size={22} />,
//             modules: [
//                 isAdmin && {
//                     name: "Utilisateurs",
//                     link: "/users",
//                     activePatterns: [{ path: "/users"}],
//                     icon: <Users size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Boutiques",
//                     link: "/shops",
//                     activePatterns: [{ path: "/shops"}],
//                     icon: <Store size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Rapports",
//                     link: "/reports",
//                     activePatterns: [{ path: "/reports"}],
//                     icon: <BarChart3 size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Statistiques",
//                     link: "/stats",
//                     activePatterns: [{ path: "/stats"}],
//                     icon: <BarChart3 size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Logs",
//                     link: "/logs",
//                     activePatterns: [{ path: "/logs" }],
//                     icon: <ClipboardList size={20} />,
//                 },
//             ].filter(Boolean),
//         },
//     ].filter((group) => group.modules.length > 0);

//     const defaultOpenGroup = moduleGroups.find((group) =>
//         group.modules.some((module) => isActive(module)),
//     )?.title;

//     const [openGroup, setOpenGroup] = useState(defaultOpenGroup);

//     function toggleGroup(groupName) {
//         setOpenGroup(openGroup === groupName ? null : groupName);
//     }

//     return (
//         <div className="flex min-h-screen">
//             {/* SIDEBAR */}
//             <aside className="w-[270px] bg-gray-100 flex flex-col dark:bg-gray-800 transition">
//                 <div className="overflow-y-auto h-[100vh] no-scrollbar style={{ scrollbarWidth: 'none' }}">
//                     {/* LOGO */}
//                     <div className="h-20 flex items-center px-6">
//                         <Link href="/" className="flex items-center gap-3">
//                             <img
//                                 src="/logo.png"
//                                 alt="TCF Logo"
//                                 className="h-12 w-12 object-contain hover:scale-105 transition"
//                             />

//                             <div>
//                                 <h1 className="text-xl font-bold text-gray-800 dark:text-gray-200 transition">
//                                     TFC
//                                 </h1>

//                                 <p className="text-xs text-gray-400 dark:text-gray-300 transition">
//                                     Smart Management
//                                 </p>
//                             </div>
//                         </Link>
//                     </div>

//                     {/* MENU */}
//                     <div className="flex-1 overflow-y-auto p-4 space-y-3">
//                         <div className="space-x-8 sm:-my-px sm:ms-10 sm:flex">
//                             <NavLink
//                                 href={route("dashboard")}
//                                 active={route().current("dashboard")}
//                                 className="text-black dark:text-gray-200 transition"
//                             >
//                                 Dashboard
//                             </NavLink>
//                         </div>
//                         {moduleGroups.map((group, index) => (
//                             <div
//                                 key={index}
//                                 className="rounded-2xl border border-gray-300 bg-gray-200/50 dark:bg-gray-700 dark:border-gray-600 overflow-hidden transition"
//                             >
//                                 {/* GROUPE */}
//                                 <button
//                                     onClick={() => toggleGroup(group.title)}
//                                     className="flex w-full items-center justify-between px-5 py-4 hover:bg-gray-300 transition dark:hover:bg-gray-500"
//                                 >
//                                     <div className="flex items-center gap-3">
//                                         <div className="text-blue-600 dark:text-blue-400 transition">
//                                             {group.icon}
//                                         </div>

//                                         <span className="font-semibold text-gray-700 dark:text-gray-100 transition">
//                                             {group.title}
//                                         </span>
//                                     </div>

//                                     <ChevronDown
//                                         size={18}
//                                         className={`transition ${
//                                             openGroup === group.title
//                                                 ? "rotate-180"
//                                                 : ""
//                                         }`}
//                                     />
//                                 </button>

//                                 {/* SOUS MODULES */}
//                                 <div
//                                     className={`transition-all duration-300 overflow-hidden ${
//                                         openGroup === group.title
//                                             ? "max-h-[500px]"
//                                             : "max-h-0"
//                                     }`}
//                                 >
//                                     <div className="px-3 pb-3 space-y-1">
//                                         {group.modules.map((module, i) => (
//                                             <Link
//                                                 key={i}
//                                                 href={module.link}
//                                                 className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition
// ${
//     isActive(module)
//         ? "bg-blue-600 text-white shadow-md dark:bg-gray-600 dark:text-blue-400 transition"
//         : "text-gray-600 hover:bg-blue-300 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-500 dark:hover:text-white transition"
// }`}
//                                             >
//                                                 <span
//                                                     className={
//                                                         isActive(module)
//                                                             ? "text-white transition"
//                                                             : "text-blue-500 dark:text-blue-400 transition"
//                                                     }
//                                                 >
//                                                     {module.icon}
//                                                 </span>

//                                                 <span>{module.name}</span>
//                                             </Link>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </aside>

//             {/* MAIN */}
//             <div className="flex-1 flex flex-col bg-gray-100 dark:bg-gray-800 transition">
//                 {/* TOPBAR */}
//                 <header className="h-20 px-8 flex items-center justify-between">
//                     <SearchBar />
//                     <div className="flex items-center justify-between">
//                         <button
//                             onClick={() => setDarkMode(!darkMode)}
//                             className="
//         px-3 py-2 rounded-lg
//         bg-gray-200
//         dark:bg-gray-700
//         dark:text-white
//         transition
//     "
//                         >
//                             {darkMode ? "☀️" : "🌙"}
//                         </button>

//                         {/* USER */}
//                         <div className="hidden sm:ms-6 sm:flex sm:items-center">
//                             <div className="border-t border-gray-100 dark:border-gray-600 p-4">
//                                 <Dropdown>
//                                     <Dropdown.Trigger>
//                                         <button className="flex w-full items-center gap-3 rounded-xl p-3 hover:bg-white dark:hover:bg-gray-600 transition">
//                                             <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
//                                                 {user.name.charAt(0)}
//                                             </div>

//                                             <div className="flex-1 text-left">
//                                                 <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
//                                                     {user.name}
//                                                 </p>

//                                                 <p className="text-xs text-gray-400 dark:text-gray-300">
//                                                     {user.email}
//                                                 </p>
//                                             </div>
//                                             <svg
//                                                 className="-me-0.5 ms-2 h-4 w-4"
//                                                 xmlns="http://www.w3.org/2000/svg"
//                                                 viewBox="0 0 20 20"
//                                                 fill="currentColor"
//                                             >
//                                                 <path
//                                                     fillRule="evenodd"
//                                                     d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
//                                                     clipRule="evenodd"
//                                                 />
//                                             </svg>
//                                         </button>
//                                     </Dropdown.Trigger>

//                                     <Dropdown.Content className="bg-white dark:bg-gray-700">
//                                         <Dropdown.Link
//                                             href={route("profile.edit")}
//                                         >
//                                             Profil
//                                         </Dropdown.Link>

//                                         <Dropdown.Link
//                                             href={route("logout")}
//                                             method="post"
//                                             as="button"
//                                         >
//                                             Déconnexion
//                                         </Dropdown.Link>
//                                     </Dropdown.Content>
//                                 </Dropdown>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="-me-2 flex items-center sm:hidden">
//                         <Dropdown>
//                             <Dropdown.Trigger>
//                                 <button className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 transition duration-150 ease-in-out hover:bg-gray-400 hover:text-gray-500 focus:bg-gray-400 focus:text-gray-500 focus:outline-none">
//                                     <svg
//                                         className="h-6 w-6"
//                                         stroke="currentColor"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                     >
//                                         <path
//                                             className={
//                                                 !showingNavigationDropdown
//                                                     ? "inline-flex"
//                                                     : "hidden"
//                                             }
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeWidth="2"
//                                             d="M4 6h16M4 12h16M4 18h16"
//                                         />
//                                         <path
//                                             className={
//                                                 showingNavigationDropdown
//                                                     ? "inline-flex"
//                                                     : "hidden"
//                                             }
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeWidth="2"
//                                             d="M6 18L18 6M6 6l12 12"
//                                         />
//                                     </svg>
//                                 </button>
//                             </Dropdown.Trigger>

//                             <Dropdown.Content className="bg-white dark:bg-gray-700">
//                                 <div>
//                                     <div className="space-y-1 pb-3 pt-2">
//                                         <ResponsiveNavLink
//                                             href={route("dashboard")}
//                                             active={route().current(
//                                                 "dashboard",
//                                             )}
//                                             className="text-black dark:text-gray-100 transition hover:bg-gray-200 dark:hover:bg-gray-600 "
//                                         >
//                                             Dashboard
//                                         </ResponsiveNavLink>
//                                     </div>

//                                     <div className="border-t border-gray-200 pb-1 pt-4">
//                                         <div className="px-4">
//                                             <div className="text-base font-medium text-gray-800 dark:text-gray-200">
//                                                 {user.name}
//                                             </div>
//                                             <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
//                                                 {user.email}
//                                             </div>
//                                         </div>

//                                         <div className="mt-3 space-y-1">
//                                             <ResponsiveNavLink
//                                                 href={route("profile.edit")}
//                                                 className="text-black dark:text-gray-100 transition hover:bg-gray-200 dark:hover:bg-gray-600 "
//                                             >
//                                                 Profile
//                                             </ResponsiveNavLink>
//                                             <ResponsiveNavLink
//                                                 method="post"
//                                                 href={route("logout")}
//                                                 as="button"
//                                                 className="text-black dark:text-gray-100 transition hover:bg-gray-200 dark:hover:bg-gray-600 "
//                                             >
//                                                 Log Out
//                                             </ResponsiveNavLink>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </Dropdown.Content>
//                         </Dropdown>
//                     </div>
//                 </header>

//                 {/* CONTENT */}
//                 <main className="flex-1 p-2 bg-white dark:bg-gray-900 rounded-xl transition">
//                     <div className="overflow-y-auto h-[89vh] no-scrollbar style={{ scrollbarWidth: 'none' }}">
//                         {children}
//                     </div>
//                 </main>
//             </div>
//         </div>
//     );
// }

// import { ConfirmProvider } from "@/Components/UI/ConfirmDialog";
// import ConfirmProvider from "@/Components/UI/ConfirmDialog/ConfirmProvider";
import { useState } from "react";

import Sidebar from "@/Components/Layout/Sidebar";
import Topbar from "@/Components/Layout/Topbar";

export default function AuthenticatedLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    // console.log("AuthenticatedLayout chargé");

    return (
        // <ConfirmProvider>
            <div
                className="
                flex

                h-screen
                overflow-hidden

                bg-gray-100
                dark:bg-gray-800
            "
            >
                {/* Sidebar */}

                <Sidebar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />

                {/* Main */}

                <div
                    className="
                    flex
                    flex-col

                    flex-1

                    min-w-0
                    w-full
                "
                >
                    {/* Topbar */}

                    <Topbar setSidebarOpen={setSidebarOpen} />

                    {/* Content */}

                    <main
                        className="
                        flex-1

                        p-2
                        w-full
                       

                        overflow-hidden
                    "
                    >
                        <div
                            className="
                            h-full
                            w-full

                            overflow-y-auto

                            rounded-xl

                            bg-white
                            dark:bg-gray-900

                            transition

                            no-scrollbar
                        "
                        >
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        // </ConfirmProvider>
    );
}

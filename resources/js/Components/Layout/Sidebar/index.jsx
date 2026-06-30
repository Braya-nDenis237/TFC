import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import NavLink from "@/Components/NavLink";

import getSidebarGroups from "@/config/sidebar";

import SidebarHeader from "./SidebarHeader";
import SidebarFooter from "./SidebarFooter";
import SidebarGroup from "./SidebarGroup";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
    const { auth } = usePage().props;

    const roles = usePage().props.roles || [];

    const isAdmin = roles.includes("admin");
    const isCaissiere = roles.includes("caissiere");
    const isVendeur = roles.includes("vendeur");
    const isMagasinier = roles.includes("magasinier");
    const isTechnicien = roles.includes("technicien");

    // const permissions = auth.permissions || [];

    const currentUrl = usePage().url;

    /*
    |--------------------------------------------------------------------------
    | Permissions
    |--------------------------------------------------------------------------
    */

    // function can(permission) {
    //     return permissions.includes(permission);
    // }

    /*
    |--------------------------------------------------------------------------
    | Groupes visibles
    |--------------------------------------------------------------------------
    */

    // const groups = sidebar
    //     .map((group) => ({
    //         ...group,

    //         modules: group.modules.filter((module) => can(module.permission)),
    //     }))
    //     .filter((group) => group.modules.length > 0);

    const groups = getSidebarGroups({
        isAdmin,
        isCaissiere,
        isVendeur,
        isMagasinier,
        isTechnicien,
    });

    /*
    |--------------------------------------------------------------------------
    | Module actif
    |--------------------------------------------------------------------------
    */

    function isActive(module) {
        if (!module.activePatterns) {
            return currentUrl === module.link;
        }

        return module.activePatterns.some((pattern) =>
            currentUrl.startsWith(pattern),
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Groupe ouvert
    |--------------------------------------------------------------------------
    */

    const defaultOpenGroup =
        groups.find((group) => group.modules.some((module) => isActive(module)))
            ?.title ?? null;

    const [openGroup, setOpenGroup] = useState(defaultOpenGroup);

    function toggleGroup(title) {
        setOpenGroup((current) => (current === title ? null : title));
    }

    return (
        <>
            {/* Overlay mobile */}

            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="
                        fixed
                        inset-0
                        bg-black/40
                        z-40
                        lg:hidden
                    "
                />
            )}

            {/* Sidebar */}

            <aside
                className={`
                    fixed
                    lg:relative
                    
                    lg:translate-x-0

                    left-0
                    top-0

                    z-50

                    h-screen
                    w-[270px]

                    bg-gray-100
                    dark:bg-gray-800

                    flex
                    flex-col

                    transition-transform
                    duration-300

                    ${
                        sidebarOpen
                            ? "translate-x-0"
                            : "-translate-x-full lg:translate-x-0"
                    }
                `}
            >
                <SidebarHeader setSidebarOpen={setSidebarOpen} />

                {/* Dashboard */}

                <div className="px-4">
                    <NavLink
                        href={route("dashboard")}
                        active={route().current("dashboard")}
                    >
                        Dashboard
                    </NavLink>
                </div>

                {/* Menu */}

                <div
                    className="
                        flex-1
                        overflow-y-auto

                        p-4

                        space-y-3

                        no-scrollbar
                    "
                >
                    {groups.map((group) => (
                        <SidebarGroup
                            key={group.id}
                            group={group}
                            open={openGroup === group.title}
                            toggle={() => toggleGroup(group.title)}
                            isActive={isActive}
                            setSidebarOpen={setSidebarOpen}
                        />
                    ))}
                </div>

                {/* <SidebarFooter /> */}
            </aside>
        </>
    );
}

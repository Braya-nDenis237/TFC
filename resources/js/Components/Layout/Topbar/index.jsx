import { Menu } from "lucide-react";

import SearchBar from "@/Components/Search/SearchBar";
import ThemeToggle from "./ThemeToggle";
import UserDropdown from "./UserDropdown";

export default function Topbar({ setSidebarOpen }) {
    return (
        <header
            className="
                h-20


                lg:px-8

                gap-2
                lg:gap-4 

                flex
                items-center
                justify-between

                bg-gray-100
                dark:bg-gray-800
                dark:border-gray-700
            "
        >
            {/* LEFT */}

            <div
                className="
                    flex
                    items-center
                    gap-2 

                    lg:gap-4 
                    

                    flex-1
                "
            >
                {/* Mobile */}

                <button
                    onClick={() => setSidebarOpen(true)}
                    className="
                        lg:hidden

                        p-2

                        rounded-xl

                        hover:bg-gray-200
                        dark:hover:bg-gray-700

                        transition
                    "
                >
                    <Menu size={22} />
                </button>

                {/* Search */}

                <SearchBar />
            </div>

            {/* RIGHT */}

            <div
                className="
                    flex
                    items-center
                    gap-2
                    lg:gap-4 
                "
            >
                <ThemeToggle />

                <UserDropdown />
            </div>
        </header>
    );
}

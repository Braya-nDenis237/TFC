import { Moon, Sun } from "lucide-react";
import useDarkMode from "@/hooks/useDarkMode";

export default function ThemeToggle() {
    const { darkMode, toggleDarkMode } = useDarkMode();

    return (
        <button
            onClick={toggleDarkMode}
            className="
                h-11
                w-11

                rounded-xl

                bg-gray-200
                dark:bg-gray-700

                flex
                items-center
                justify-center

                transition
                hover:scale-105
            "
        >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}

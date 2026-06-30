import { ChevronDown } from "lucide-react";
import SidebarItem from "./SidebarItem";

export default function SidebarGroup({
    group,
    open,
    toggle,
    isActive,
    setSidebarOpen,
}) {
    const GroupIcon = group.icon;

    return (
        <div
            className="
                rounded-2xl
                border
                border-gray-300
                bg-gray-200/50
                dark:bg-gray-700
                dark:border-gray-600
                overflow-hidden
            "
        >
            <button
                onClick={toggle}
                className="
                    flex
                    items-center
                    justify-between
                    w-full
                    px-5
                    py-4
                    hover:bg-gray-300
                    dark:hover:bg-gray-600
                    transition
                "
            >
                <div className="flex items-center gap-3">
                    <span className="text-blue-600 dark:text-blue-400">
                        <GroupIcon size={22} />
                    </span>

                    <span className="font-semibold text-gray-700 dark:text-white">
                        {group.title}
                    </span>
                </div>

                <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                    }`}
                />
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ${
                    open ? "max-h-[700px]" : "max-h-0"
                }`}
            >
                <div className="p-2 space-y-1">
                    {group.modules.map((module) => (
                        <SidebarItem
                            key={module.id}
                            module={module}
                            active={isActive(module)}
                            onClick={() => setSidebarOpen(false)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

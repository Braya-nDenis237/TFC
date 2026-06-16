import { Link } from "@inertiajs/react";
import { ArrowLeft, ChevronRight, Home } from "lucide-react";

export default function PageHeader({
    title,
    breadcrumbs = [],
    backUrl = null,
    action = null,
}) {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
                <div>
                    {/* Breadcrumb */}
                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            text-sm
                            text-gray-500
                            dark:text-gray-400
                            mb-3
                        "
                    >
                        <Home size={16} />

                        {breadcrumbs.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2"
                            >
                                <ChevronRight size={14} />

                                {item.href ? (
                                    <Link
                                        href={item.href}
                                        className="
                                            hover:text-blue-600
                                            transition
                                        "
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span className="font-medium">
                                        {item.label}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Retour + Titre */}
                    <div className="flex items-center gap-4">
                        {backUrl && (
                            <Link
                                href={backUrl}
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    px-4
                                    py-2
                                    rounded-xl
                                    border
                                    border-gray-300
                                    dark:border-gray-700
                                    hover:bg-gray-100
                                    dark:hover:bg-gray-800
                                    text-gray-900
                                    dark:text-gray-300
                                    transition
                                "
                            >
                                <ArrowLeft size={18} />
                                Retour
                            </Link>
                        )}

                        <h1
                            className="
                                text-3xl
                                font-bold
                                text-gray-900
                                dark:text-white
                            "
                        >
                            {title}
                        </h1>
                    </div>
                </div>

                {action && <div>{action}</div>}
            </div>
        </div>
    );
}

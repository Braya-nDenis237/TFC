import {
    ShoppingCart,
    Wrench,
    Banknote,
    RotateCcw,
    Smartphone,
} from "lucide-react";

export default function TimelineItem({
    event,
}) {
    function icon(type) {
        switch (type) {

            case "payment":
                return Banknote;

            case "repair":
                return Wrench;

            case "sale":
                return ShoppingCart;

            case "return":
                return RotateCcw;

            default:
                return Smartphone;
        }
    }

    const Icon = icon(event.type);

    return (
        <div className="flex gap-4">

            <div
                className="
                    w-10
                    h-10
                    rounded-full
                    bg-blue-100
                    flex
                    items-center
                    justify-center
                "
            >
                <Icon size={18}/>
            </div>

            <div className="flex-1">

                <p className="font-semibold">

                    {event.title}

                </p>

                <p className="text-sm text-gray-500">

                    {event.description}

                </p>

                <p className="text-xs text-gray-400 mt-1">

                    {event.date}

                </p>

            </div>

        </div>
    );
}
export default function TableContainer({ children }) {
    return (
        <div
            className="
                rounded-3xl

                border
                border-gray-200
                dark:border-gray-800

                bg-white
                dark:bg-gray-900

                shadow-sm

                overflow-hidden
            "
        >
            {children}
        </div>
    );
}
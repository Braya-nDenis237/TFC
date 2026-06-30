export default function MobileView({ data, renderMobile }) {
    return (
        <div
            className="
                sm:hidden

                max-h-[70vh]

                overflow-y-auto

                space-y-4

                p-4
            "
        >
            {data.map(renderMobile)}
        </div>
    );
}

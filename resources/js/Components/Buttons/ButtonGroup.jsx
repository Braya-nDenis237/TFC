export default function ButtonGroup({ children, className = "" }) {
    return (
        <div
            className={`
                flex
                items-center
                justify-end
                gap-2
               
                ${className}
            `}
        >
            {children}
        </div>
    );
}
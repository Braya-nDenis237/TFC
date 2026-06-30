// import TableHeader from "./TableHeader";
// import TableBody from "./TableBody";
// import MobileView from "./MobileView";
// import EmptyState from "./EmptyState";

// export default function DataTable({
//     columns,
//     data,
//     renderRow,
//     renderMobile,
//     emptyState,
// }) {
//     if (!data.length) {
//         return emptyState;
//     }

//     return (
//         <>
//             {/* Mobile */}

//             <div
//                 className="
//         block
//         sm:hidden

//         p-4

//         space-y-4
//     "
//             >
//                 <MobileView data={data} renderMobile={renderMobile} />
//             </div>

//             {/* Desktop */}

//             <div
//                 className="
//                     hidden
//                     sm:block

//                     overflow-x-auto
//                 "
//             >
//                 <table className="min-w-full">
//                     <TableHeader columns={columns} />

//                     <TableBody data={data} renderRow={renderRow} />
//                 </table>
//             </div>
//         </>
//     );
// }

import TableContainer from "./TableContainer";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import MobileView from "./MobileView";

export default function DataTable({
    columns,
    data,
    renderRow,
    renderMobile,
    emptyState,
}) {
    if (!data.length) {
        return emptyState;
    }

    return (
        <TableContainer>
            {/* Mobile */}

            <MobileView data={data} renderMobile={renderMobile} />

            {/* Desktop */}

            <div
                className="
                    hidden
                    sm:block

                    max-h-[70vh]

                    overflow-auto
                "
            >
                <table className="min-w-full">
                    <TableHeader columns={columns} />

                    <TableBody data={data} renderRow={renderRow} />
                </table>
            </div>
        </TableContainer>
    );
}

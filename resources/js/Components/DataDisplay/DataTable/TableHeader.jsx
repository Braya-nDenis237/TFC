// export default function TableHeader({
//     columns = [
//         { key: "name", width: "50%", label: "Name" },
//         { key: "type", width: "25%", label: "Type" },
//         { key: "actions", width: "25%", label: "Actions" },
//     ],
// }) {
//     return (
//         <thead
//             className="
//                 bg-gray-100
//                 dark:bg-gray-800
//             "
//         >
//             <tr>
//                 {columns.map((column) => (
//                     <th
//                         key={column.key}
//                         className={`
//                             p-4
//                             font-semibold

//                             text-gray-700
//                             dark:text-gray-300

//                             ${
//                                 column.align === "right"
//                                     ? "text-right"
//                                     : "text-left"
//                             }
//                         `}
//                     >
//                         {column.label}
//                     </th>
//                 ))}
//             </tr>
//         </thead>
//     );
// }

export default function TableHeader({ columns }) {
    return (
        <thead
            className="
                sticky
                top-0
                z-10

                bg-gray-50
                dark:bg-gray-800

                border-b
                border-gray-200
                dark:border-gray-700
            "
        >
            <tr>
                {columns.map((column) => (
                    <th
                        key={column.key}
                        className={`
                            px-6
                            py-4

                            text-left
                            text-sm
                            font-semibold

                            text-gray-600
                            dark:text-gray-300

                            ${column.align === "right" ? "text-right" : "text-left"}
                        `}
                        // style={{
                        //     width: column.width,
                        // }}
                    >
                        {column.label}
                    </th>
                ))}
            </tr>
        </thead>
    );
}

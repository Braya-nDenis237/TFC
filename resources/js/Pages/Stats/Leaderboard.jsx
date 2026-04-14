import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Leaderboard({ leaders = [] }) {
    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-6">
                <h2 className="text-2xl font-bold">🏆 Leaderboard Vendeurs</h2>

                <div className="bg-white shadow rounded">
                    <table className="w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th>#</th>
                                <th>Vendeur</th>
                                <th>Ventes</th>
                                <th>CA</th>
                                <th>Objectif</th>
                                <th>Progression</th>
                            </tr>
                        </thead>

                        <tbody>
                            {leaders.map((l, index) => {
                                const color =
                                    l.progress >= 100
                                        ? "text-green-600"
                                        : l.progress >= 70
                                          ? "text-yellow-500"
                                          : "text-red-500";

                                return (
                                    <tr
                                        key={index}
                                        className="border-t text-center"
                                    >
                                        {/*  RANG */}
                                        <td className="font-bold">
                                            {index === 0 && "🥇"}
                                            {index === 1 && "🥈"}
                                            {index === 2 && "🥉"}
                                            {index > 2 && index + 1}
                                        </td>

                                        <td>{l.user.name}</td>

                                        <td>{l.count}</td>

                                        <td className="font-bold">{l.total}</td>

                                        <td>{l.target}</td>

                                        <td className={color}>
                                            <div className="w-full bg-gray-200 rounded h-2 mt-1">
                                                <div
                                                    className="bg-green-500 h-2 rounded"
                                                    style={{
                                                        width: `${l.progress}%`,
                                                    }}
                                                ></div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

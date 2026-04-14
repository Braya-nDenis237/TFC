import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function ReportsIndex({
    salesTotal,
    repairsTotal,
    todaySales,
    todayRepairs,
}) {
    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h2 className="text-xl font-bold mb-4">Rapports</h2>

                <p>💰 CA total ventes: {salesTotal}</p>
                <p>🔧 CA réparations: {repairsTotal}</p>

                <hr className="my-4" />

                <p>📅 Aujourd’hui ventes: {todaySales}</p>
                <p>📅 Aujourd’hui réparations: {todayRepairs}</p>
            </div>
        </AuthenticatedLayout>
    );
}

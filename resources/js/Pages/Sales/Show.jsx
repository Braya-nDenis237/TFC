import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Show({ sale }) {
    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
                <h1 className="text-xl font-bold mb-4">Facture #{sale.id}</h1>

                {/* client */}
                <p>
                    <strong>Client :</strong> {sale.client?.name || "Anonyme"}
                </p>

                <p>
                    <strong>Téléphone :</strong> {sale.client?.phone || "-"}
                </p>

                {/* produits */}
                <h2 className="mt-4 font-bold">Articles</h2>

                {sale.items.map((item) => (
                    <div key={item.id} className="border-b py-2">
                        {item.variant.product.brand} {item.variant.model} -{" "}
                        {item.sale_price}
                    </div>
                ))}

                {/* total */}
                <h2 className="mt-4 font-bold text-lg">Total : {sale.total}</h2>
            </div>
        </AuthenticatedLayout>
    );
}

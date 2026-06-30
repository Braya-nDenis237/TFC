import BrandView from "./BrandView";
import ModelView from "./ModelView";
import StorageView from "./StorageView";
import ArrivalView from "./ArrivalView";
import BestSellerView from "./BestSellerView";
import LowStockView from "./LowStockView";
import AnalyticsView from "./AnalyticsView";

export default function InventoryContent({ view, data }) {
    switch (view) {
        case "brands":
            return <BrandView brands={data.brands} />;

        case "models":
            return <ModelView models={data.models} />;

        case "storages":
            return <StorageView storages={data.storages} />;

        case "arrivals":
            return <ArrivalView arrivals={data.arrivals} />;

        case "best":
            return <BestSellerView bestSellers={data.bestSellers} />;

        case "low":
            return <LowStockView lowStock={data.lowStock} />;

        case "analytics":
            return (
                <AnalyticsView
                    rotationRate={data.rotationRate}
                    mostProfitable={data.mostProfitable}
                    deadStock={data.deadStock}
                />
            );

        default:
            return null;
    }
}

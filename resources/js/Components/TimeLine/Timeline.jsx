import TimelineItem from "./TimelineItem";

export default function Timeline({
    events = [],
}) {

    if (events.length === 0) {

        return (

            <div
                className="
                    text-center
                    py-10
                    text-gray-500
                "
            >
                Aucun historique.
            </div>

        );

    }

    return (

        <div className="mt-8">

            <h3
                className="
                    font-bold
                    text-lg
                    mb-5
                "
            >
                Historique
            </h3>

            <div className="space-y-6">

                {events.map((event,index)=>(

                    <TimelineItem

                        key={index}

                        event={event}

                    />

                ))}

            </div>

        </div>

    );

}
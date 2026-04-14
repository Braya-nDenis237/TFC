export default function Logs({ logs }) {
    return (
        <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Logs activité</h2>

            {logs.map((log) => (
                <div key={log.id} className="border p-2 mb-2">
                    <p>
                        <b>{log.action}</b>
                    </p>
                    <p>{log.description}</p>
                    <p>{log.created_at}</p>
                </div>
            ))}
        </div>
    );
}

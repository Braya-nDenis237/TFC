export default function ProgressBar({
    current,
    total,
}) {
    const percent =
        total > 0
            ? Math.min(
                  (current / total) * 100,
                  100
              )
            : 0;

    return (
        <div className="mt-4">
            <div className="flex justify-between mb-1 text-sm">
                <span>Progression</span>

                <span>
                    {percent.toFixed(0)}%
                </span>
            </div>

            <div className="w-full h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <div
                    className="bg-green-600 h-full transition-all"
                    style={{
                        width: `${percent}%`,
                    }}
                />
            </div>
        </div>
    );
}
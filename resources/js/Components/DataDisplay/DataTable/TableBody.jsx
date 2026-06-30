export default function TableBody({
    data,
    renderRow,
}) {
    return (
        <tbody>
            {data.map(renderRow)}
        </tbody>
    );
}
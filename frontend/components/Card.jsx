export default function Card({ title, value }) {
  return (
    <div className="bg-white shadow p-4 rounded">
      <h2 className="text-sm text-gray-500">{title}</h2>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
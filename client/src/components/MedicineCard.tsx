type MedicineCardProps = {
  name: string;
  strength: string;
  tabletsPerDose: string;
  purpose: string;
  time: string;
  durationDays: string;
  onDelete: () => void;
  onEdit: () => void;
};

export default function MedicineCard({
  name,
  strength,
  tabletsPerDose,
  purpose,
  time,
  durationDays,
  onDelete,
  onEdit,
}: MedicineCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border text-left">
      <h2 className="text-2xl font-bold text-gray-900">
        {name}
      </h2>

      <p className="text-gray-600 mt-2">
        Strength: {strength}
      </p>

      <p className="text-gray-600 mt-2">
        Tablets per dose: {tabletsPerDose}
      </p>

      <p className="text-gray-600 mt-2">
        Purpose: {purpose}
      </p>

      <p className="text-gray-500 mt-2">
        Time: {time}
      </p>

      <p className="text-gray-500 mt-2">
        Duration: {durationDays} days
      </p>
      <button
        onClick={onEdit}
        className="mt-4 mr-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
     >
        Edit
     </button>
      <button
        onClick={onDelete}
        className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
      >
        Delete
     </button>
    </div>
  );
}
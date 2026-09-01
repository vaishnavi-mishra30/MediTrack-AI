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
      <div className="flex items-center gap-3">
        <div className="text-3xl">
          💊
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          {name}
        </h2>
     </div>

    <p className="text-gray-600 mt-2">
       Strength: <span className="font-semibold text-gray-900">{strength}</span>
    </p>

    <p className="text-gray-600 mt-2">
      Tablets per dose:{" "}
    <span className="font-semibold text-gray-900">
     {tabletsPerDose}
    </span>
    </p>

   <p className="text-gray-600 mt-2">
     Purpose: <span className="font-semibold text-gray-900">{purpose}</span>
   </p>

  <p className="text-gray-600 mt-2">
    Time: <span className="font-semibold text-gray-900">{time}</span>
</p>

<p className="text-gray-600 mt-2">
  Duration:{" "}
  <span className="font-semibold text-gray-900">
    {durationDays} days
  </span>
</p>
      <div className="mt-4 flex gap-3">
       <button
         onClick={onEdit}
         className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >
            Delete
        </button>
      </div>
    </div>
  );
}
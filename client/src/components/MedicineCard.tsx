type MedicineCardProps = {
  name: string;
  strength: string;
  tabletsPerDose: string;
  purpose: string;
  time: string;
  durationDays: string;
};

export default function MedicineCard({
  name,
  strength,
  tabletsPerDose,
  purpose,
  time,
  durationDays,
}: MedicineCardProps) {
  return (
    <div className="bg-gray-50 p-5 rounded-xl text-left">
      <h2 className="text-xl font-semibold text-gray-900">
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
    </div>
  );
}
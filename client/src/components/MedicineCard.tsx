type MedicineCardProps = {
    name: string;
    dosage: string;
    purpose: string;
    time: string
};

export default function MedicineCard({
    name,
    dosage,
    purpose,
    time,
}: MedicineCardProps){
    return (
        <div className="bg-gray-50 p-5 rounded-xl">
            <h2 className="text-xl font-semibold text-gray-900">
                {name} {dosage}
            </h2>
            <p className="text-gray-600 mt-2">
                {purpose}
            </p>
            <p className="text-gray-500 mt-2">
                Time: {time}
            </p>
        </div>
    );
}
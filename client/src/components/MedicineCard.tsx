type MedicineCardProps = {
    name: string;
    purpose: string;
};

export default function MedicineCard({
    name,
    purpose,
}: MedicineCardProps){
    return (
        <div className="bg-gray-50 p-5 rounded-xl">
            <h2 className="text-xl font-semibold text-gray-900">
                {name}
            </h2>
            <p className="text-gray-600 mt-2">
                {purpose}
            </p>
        </div>
    );
}
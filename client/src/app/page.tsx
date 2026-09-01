"use client";

import { useState } from "react";
import MedicineCard from "@/components/MedicineCard";

export default function Home() {
  const [status, setStatus] = useState("Not Taken");
  const [name, setName] = useState("");
  const [strength, setStrength] = useState("");
  const [tabletsPerDose, setTabletsPerDose] = useState("");
  const [purpose, setPurpose] = useState("");
  const [time, setTime] = useState("");
  const [durationDays, setDurationDays] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  

  const [medicines, setMedicines] = useState([
  {
    id: 1,
    name: "Paracetamol",
    strength: "500mg",
    tabletsPerDose: "1",
    purpose: "Pain and fever relief",
    time: "08:00",
    durationDays: "5",
  },
  {
    id: 2,
    name: "Vitamin D3",
    strength: "1000 IU",
    tabletsPerDose: "1",
    purpose: "Vitamin D supplementation",
    time: "09:00",
    durationDays: "30",
  },
  {
    id: 3,
    name: "Aspirin",
    strength: "75mg",
    tabletsPerDose: "1",
    purpose: "Blood clot prevention",
    time: "20:00",
    durationDays: "30",
  },
]);
function addMedicine() {
  const newMedicine = {
    id: Date.now(),
    name: name,
    strength: strength,
    tabletsPerDose: tabletsPerDose,
    purpose: purpose,
    time: time,
    durationDays: durationDays,
  };

  setMedicines([...medicines, newMedicine]);
  setName("");
  setStrength("");
  setTabletsPerDose("");
  setPurpose("");
  setTime("");
  setDurationDays(""); 
}
function deleteMedicine(id: number) {
  setMedicines(
    medicines.filter((medicine) => medicine.id !== id)
  );
}
function editMedicine(medicine: typeof medicines[0]) {
  setName(medicine.name);
  setStrength(medicine.strength);
  setTabletsPerDose(medicine.tabletsPerDose);
  setPurpose(medicine.purpose);
  setTime(medicine.time);
  setDurationDays(medicine.durationDays);

  setEditingId(medicine.id);
}
function updateMedicine() {
  setMedicines(
    medicines.map((medicine) =>
      medicine.id === editingId
        ? {
            ...medicine,
            name: name,
            strength: strength,
            tabletsPerDose: tabletsPerDose,
            purpose: purpose,
            time: time,
            durationDays: durationDays,
          }
        : medicine
    )
  );

  setEditingId(null);

  setName("");
  setStrength("");
  setTabletsPerDose("");
  setPurpose("");
  setTime("");
  setDurationDays("");
}

  return (
   <main className="min-h-screen bg-gray-100 p-6">
  <div className="max-w-6xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

    {/* HEADER */}
    <div className="text-center">
      <h1 className="text-4xl font-bold text-blue-600">
        Welcome to MediTrack AI :)
      </h1>

      <p className="text-gray-600 mt-4">
        Manage your medicines safely and easily.
      </p>
    </div>

    {/* TWO COLUMN LAYOUT */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">

      {/* LEFT SIDE — FORM */}
      <div className="bg-gray-50 p-6 rounded-xl border">
        <h2 className="text-2xl font-semibold text-gray-900">
          {editingId !== null ? "Edit Medicine" : "Add Medicine"}
        </h2>

        <p className="text-gray-500 mt-2">
          Enter your medicine details below.
        </p>
        
        <input
          type="text"
          placeholder="Enter medicine name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-6 border p-3 rounded-lg w-full text-black placeholder:text-gray-500"
        />

        <input
          type="text"
          placeholder="Enter strength (example: 500mg)"
          value={strength}
          onChange={(event) => setStrength(event.target.value)}
          className="mt-4 border p-3 rounded-lg w-full text-black placeholder:text-gray-500"
        />

        <input
          type="number"
          placeholder="Tablets per dose"
          value={tabletsPerDose}
          onChange={(event) => setTabletsPerDose(event.target.value)}
          className="mt-4 border p-3 rounded-lg w-full text-black placeholder:text-gray-500"
        />

        <input
          type="text"
          placeholder="Purpose (example: Pain relief)"
          value={purpose}
          onChange={(event) => setPurpose(event.target.value)}
          className="mt-4 border p-3 rounded-lg w-full text-black placeholder:text-gray-500"
        />

        <input
          type="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
          className="mt-4 border p-3 rounded-lg w-full text-black"
        />

        <input
          type="number"
          placeholder="Duration in days"
          value={durationDays}
          onChange={(event) => setDurationDays(event.target.value)}
          className="mt-4 border p-3 rounded-lg w-full text-black placeholder:text-gray-500"
        />

        <button
          onClick={editingId !== null ? updateMedicine : addMedicine}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          {editingId !== null ? "Update Medicine" : "Add Medicine"}
        </button>
      </div>


      {/* RIGHT SIDE — MEDICINES */}
      <div className="bg-gray-50 p-6 rounded-xl border">
        <h2 className="text-2xl font-semibold text-gray-900">
          Your Medicines
        </h2>

        <div className="mt-6 space-y-4">
          {medicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              name={medicine.name}
              strength={medicine.strength}
              tabletsPerDose={medicine.tabletsPerDose}
              purpose={medicine.purpose}
              time={medicine.time}
              durationDays={medicine.durationDays}
              onDelete={() => deleteMedicine(medicine.id)}
              onEdit={() => editMedicine(medicine)}
            />
          ))}
        </div>
      </div>

    </div>


    {/* DOSE STATUS */}
    <p className="mt-6 text-black">
      Dose Status: {status}
    </p>

    {status === "Taken" && (
      <p className="mt-2 text-green-600">
        Great! Your dose has been recorded.
      </p>
    )}

    {status === "Skipped" && (
      <p className="mt-2 text-yellow-600">
        You skipped this dose.
      </p>
    )}

    {status === "Missed" && (
      <p className="mt-2 text-red-600">
        This dose was missed.
      </p>
    )}

    <div className="mt-4 flex gap-3 justify-center">
      <button
        onClick={() => setStatus("Taken")}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
      >
        Take Dose
      </button>

      <button
        onClick={() => setStatus("Skipped")}
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg"
      >
        Skip Dose
      </button>

      <button
        onClick={() => setStatus("Missed")}
        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
      >
        Missed Dose
      </button>
    </div>

  </div>
</main>
  );
}
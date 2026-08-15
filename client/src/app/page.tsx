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

  const medicines = [
    {
      id: 1,
      name: "Paracetamol",
      dosage: "500mg",
      purpose: "Pain and fever relief",
      time: "08:00 AM",
    },
    {
      id: 2,
      name: "Vitamin D3",
      dosage: "1000 IU",
      purpose: "Vitamin D supplementation",
      time: "09:00 AM",
    },
    {
      id: 3,
      name: "Aspirin",
      dosage: "75mg",
      purpose: "Blood clot prevention",
      time: "08:00 PM",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-blue-600">
          Welcome to MediTrack AI
        </h1>

        <p className="text-gray-600 mt-4">
          Manage your medicines safely and easily.
        </p>

        <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
          Get Started
        </button>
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

        <div className="mt-6 space-y-4">
          {medicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              name={medicine.name}
              dosage={medicine.dosage}
              purpose={medicine.purpose}
              time={medicine.time}
            />
          ))}
        </div>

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
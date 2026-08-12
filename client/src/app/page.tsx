"use client";
import { useState } from "react";
import MedicineCard from "@/components/MedicineCard";
export default function Home() {
  const [status,setStatus] = useState("Not Taken")
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-blue-600">
          Welcome to MediTrack AI
        </h1>

        <p className="text-gray-600 mt-4">
          Manage your medicines safely and easily.
        </p>
         <button className="mt-6 bg-blue-600  hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
          Get Started
        </button>
        <MedicineCard
          name="Paracetamol 500mg"
          purpose=" Pain and fever relief"
        />
        <MedicineCard
          name="Vitamin D3"
          purpose="Vitamin D supplementation"
        />
        <p className="mt-6 text-xl text-gray-900">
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
           onClick={()=> setStatus("Taken")}
           className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
        >
           Take Dose
          </button>
          <button
           onClick={()=> setStatus("Skipped")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg"
        >
           Skip Dose
          </button>
          <button
           onClick={()=> setStatus("Missed")}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
        >
           Missed Dose
         </button>
        </div>
      </div>
    </main>
  );
}
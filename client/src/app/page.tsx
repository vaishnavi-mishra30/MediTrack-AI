export default function Home() {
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
      </div>
    </main>
  );
}
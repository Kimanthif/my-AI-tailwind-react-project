export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-300 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md text-center border border-blue-100">
        <h1 className="text-4xl font-extrabold text-blue-600 drop-shadow-sm">
          Tailwind CSS + React 💙
        </h1>
        <p className="mt-4 text-gray-700 text-lg">
          Your setup is working perfectly.  
          Modify this component to explore Tailwind!
        </p>

        <button className="mt-6 bg-purple-600 hover:bg-blue-700 text-black px-6 py-3 rounded-full font-semibold shadow-md transition">
          Click Me ✨
        </button>
        <div className="mt-8 flex justify-center gap-4">
        <button className="bg-yellow-500 hover:bg-pink-600 text-black px-4 py-2 rounded-lg">Love</button>
        <button className="bg-pink-500 hover:bg-green-600 text-black px-4 py-2 rounded-lg">Explore</button>
        </div>
      </div>
    </div>
  );
}
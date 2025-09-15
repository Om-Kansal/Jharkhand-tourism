import React, { useState } from "react";

// Clean React + Tailwind UI
// Layout: Navbar → Search Bar → Cards Grid with filter/search feature

export default function TourismPage() {
  const [search, setSearch] = useState("");

  const places = [
    { id: 1, name: "Taj Mahal", img: "https://via.placeholder.com/400x220?text=Taj+Mahal" },
    { id: 2, name: "Red Fort", img: "https://via.placeholder.com/400x220?text=Red+Fort" },
    { id: 3, name: "Jaipur Palace", img: "https://via.placeholder.com/400x220?text=Jaipur+Palace" },
    { id: 4, name: "Kerala Backwaters", img: "https://via.placeholder.com/400x220?text=Kerala+Backwaters" },
    { id: 5, name: "Goa Beach", img: "https://via.placeholder.com/400x220?text=Goa+Beach" },
  ];

  const filteredPlaces = places.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navbar */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold">TT</div>
            <h1 className="font-semibold">Travel Explorer</h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-slate-600">
            <a className="hover:text-slate-900">Home</a>
            <a className="hover:text-slate-900">Places</a>
            <a className="hover:text-slate-900">Bookings</a>
            <a className="hover:text-slate-900">Contact</a>
          </nav>
        </div>
      </header>

      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mt-8 px-6">
        <input
          type="text"
          placeholder="Search places..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Cards Grid */}
      <main className="max-w-7xl mx-auto px-6 py-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPlaces.map((place) => (
          <div key={place.id} className="rounded-xl bg-white shadow hover:shadow-lg transition overflow-hidden">
            <img src={place.img} alt={place.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{place.name}</h2>
              <p className="text-sm text-slate-500 mt-1">Explore the beauty of {place.name}</p>
              <button className="mt-3 px-4 py-2 bg-indigo-600 text-white text-sm rounded-md">View Details</button>
            </div>
          </div>
        ))}

        {filteredPlaces.length === 0 && (
          <div className="col-span-full text-center text-slate-500">No results found</div>
        )}
      </main>
    </div>
  );
}

import axios from "axios";
import React, { useState } from "react";

const GalleryAplication = () => {
  const [lorumData, setLorumData] = useState([]);

  const fetchData = async () => {
    const resData = await axios.get("https://picsum.photos/v2/list?limit=10");
    setLorumData(resData.data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      <h1 className="text-center text-4xl font-extrabold py-6 tracking-wide text-blue-400 drop-shadow-md">
        📸 Gallery Application
      </h1>

      <div className="flex justify-center">
        <button
          className="bg-blue-600 cursor-pointer hover:bg-blue-700 active:scale-95 transition-all duration-200 text-lg px-8 py-3 rounded-md shadow-lg"
          onClick={fetchData}
        >
          Get Images
        </button>
      </div>

      {/* Gallery Section */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-10 pb-10">
        {lorumData.map((data) => (
          <div
            key={data.id}
            className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-blue-500/30 transition-all duration-300"
          >
            <img
              src={data.download_url}
              alt={data.author}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-blue-400">
                {data.author}
              </h2>
              <p className="text-sm text-gray-300 mt-1">
                Resolution: {data.width} × {data.height}
              </p>
              <a
                href={data.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 text-sm text-blue-400 hover:text-blue-300 transition"
              >
                View Source →
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {lorumData.length === 0 && (
        <p className="text-center text-gray-400 mt-10 text-lg italic">
          Click <span className="text-blue-400">Get Images</span> to load
          gallery.
        </p>
      )}
    </div>
  );
};

export default GalleryAplication;

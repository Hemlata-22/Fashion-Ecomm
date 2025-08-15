import React, { useState } from "react";
import { FaHeart, FaExchangeAlt, FaSearch } from "react-icons/fa";

function Card({ image, title, price }) {
  const [selectedColor, setSelectedColor] = useState("black");
  const [rating, setRating] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isCompared, setIsCompared] = useState(false);

  const colors = [
    { name: "black", code: "bg-black" },
    { name: "blue", code: "bg-blue-500" },
    { name: "yellow", code: "bg-yellow-400" },
  ];

  const handleSearch = () => {
    alert(`Searching: ${title}`);
  };

  return (
    <div className="bg-white overflow-hidden shadow-md hover:shadow-lg transition duration-300 group w-72 mx-auto">
      {/* Image with hover icons */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Hover icons */}
        <div className="absolute top-1/2 right-3 transform -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`bg-white p-2 rounded-full shadow hover:bg-gray-100 ${
              isFavorite ? "text-red-500" : "text-gray-600"
            }`}
          >
            <FaHeart className="text-sm" />
          </button>

          <button
            onClick={() => setIsCompared(!isCompared)}
            className={`bg-white p-2 rounded-full shadow hover:bg-gray-100 ${
              isCompared ? "scale-110 border border-blue-500" : ""
            }`}
          >
            <FaExchangeAlt className="text-gray-600 text-sm" />
          </button>

          <button
            onClick={handleSearch}
            className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <FaSearch className="text-gray-600 text-sm" />
          </button>
        </div>
      </div>

      {/* Text section */}
      <div className="p-4 text-center">
        {/* Title and Add to Cart toggle */}
        <div className="h-6 mb-2 relative">
          <h3 className="text-sm font-medium text-black group-hover:opacity-0 transition-opacity duration-300">
            {title}
          </h3>
          <p className="absolute inset-0 text-sm text-red-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:underline">
            + Add To Cart
          </p>
        </div>

        {/* Stars (Interactive) */}
        <div className="flex justify-center gap-1 text-yellow-500 text-sm mb-2 cursor-pointer">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              onClick={() => setRating(i + 1)}
              className={i < rating ? "text-yellow-400" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>

        {/* Price and Colors */}
        <div className="flex justify-between items-center mt-2">
          <h3 className="text-lg font-bold text-black">${price}</h3>
          <div className="flex gap-2">
            {colors.map((color) => (
              <span
                key={color.name}
                className={`w-4 h-4 rounded-full border-2 ${
                  selectedColor === color.name
                    ? "border-white ring-2 ring-gray-300"
                    : "border-transparent"
                } ${color.code} cursor-pointer transition-transform duration-200`}
                onClick={() => setSelectedColor(color.name)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;

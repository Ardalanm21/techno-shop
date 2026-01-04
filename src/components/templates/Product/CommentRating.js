"use client"
import React, { useState } from "react";

function CommentRating({ initialRating, onRate = null }) {
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(0);
  function handleClick(value) {
    setRating(value);
    if (onRate) onRate(value);
  }


const stars = [1, 2, 3, 4, 5];
  return (
    <p className="flex">
      {stars.map((s) => {
        const filled = hover ? s <= hover : s <= rating;
        return (
          <button
            key={s}
            type="button"
            className="p-1 focus:outline-none"
            onClick={() => handleClick(s)}
            onMouseEnter={() => setHover(s)}
            onMouseLeave={() => setHover(0)}
            title={`${s} ستاره`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={filled ? "currentColor" : "none"}
              stroke="currentColor"
              className={`w-6 h-6 transition-colors duration-200 ${
                filled ? "text-primary" : "text-gray-300"
              }`}
            >
              <path
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.21c.969 0 1.371 1.24.588 1.81l-3.405 2.47a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.405-2.47a1 1 0 00-1.176 0l-3.405 2.47c-.785.57-1.84-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.03 9.393c-.783-.57-.38-1.81.588-1.81h4.21a1 1 0 00.95-.69L11.05 2.927z"
              />
            </svg>
          </button>
        );
      })}
    </p>
  );
}

export default CommentRating;

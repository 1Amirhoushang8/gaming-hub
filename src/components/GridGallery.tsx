import React from "react";

const images = [
  { src: "/images/1.jpg", text: "This is watch dogs" },
  { src: "/images/2.jpg", text: "This is witcher 3 wildhunt" },
  { src: "/images/3.jpg", text: "This is resident evil 3" },
  { src: "/images/4.jpg", text: "This is assassins creed shadows" },
  { src: "/images/5.jpg", text: "This is dishonored" },
  { src: "/images/6.jpg", text: "This is minecraft" },
  { src: "/images/7.jpg", text: "This is just a Random logo" },
  { src: "/images/8.jpg", text: "This is lies of p" },
  { src: "/images/9.jpg", text: "This is control" },
];

export default function GridGallery() {
  return (
    <div className="grid grid-cols-3 gap-10 p-6">
      {images.map((img, index) => (
        <div
          key={index}
          className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer "
        >
          {/* image */}
          <img
            src={img.src}
            alt={img.text}
            className="w-full h-48 object-cover transition duration-500 group-hover:brightness-50"
          />
          {/* overlay text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
            <p className="text-white text-lg font-semibold text-center px-3">
              {img.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

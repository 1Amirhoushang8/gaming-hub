import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* --- Description --- */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">GameVerse Hub</h2>
          <p className="text-sm leading-relaxed">
            GameVerse Hub is your ultimate gaming community — connecting players, sharing updates, 
            and creating experiences that bring the digital world to life. 
            Join us to explore, compete, and evolve together.
          </p>
        </div>

        {/* --- Contact Info --- */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <i className="fa-solid fa-envelope text-blue-400"></i>
              <a href="mailto:contact@gameversehub.com" className="hover:underline">
                contact@gameversehub.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <i className="fa-solid fa-phone text-green-400"></i>
              <span>+1 (555) 987-6543</span>
            </li>
            <li className="flex items-center gap-2">
              <i className="fa-solid fa-location-dot text-red-400"></i>
              <span>Los Angeles, CA, USA</span>
            </li>
          </ul>
        </div>

        {/* --- Map & Socials --- */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Find Us</h3>

          {/* Map Embed */}
          <div className="w-full h-32 rounded-lg overflow-hidden mb-4">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.2742674373!2d-118.69192093491358!3d34.020161305892804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c0b05b0b5d33%3A0x6a3d5dff9c9cc1c8!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1682981111111!5m2!1sen!2sus"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 text-2xl justify-center md:justify-start">
            <a href="#" className="hover:text-blue-400"><i className="fab fa-telegram"></i></a>
            <a href="#" className="hover:text-pink-500"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:text-white"><i className="fab fa-x-twitter"></i></a>
            <a href="#" className="hover:text-red-600"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>

      {/* --- Bottom Copyright --- */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} GameVerse Hub. All rights reserved.
      </div>
    </footer>
  );
}

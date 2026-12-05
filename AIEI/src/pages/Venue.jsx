import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const venueImages = [
  { src: 'https://th.bing.com/th/id/OIP.WDkFOvRW0wapKrOfX9UsuQHaEc?w=390&h=230&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', alt: 'Citadel Sarovar Portico – Exterior' },
  { src: 'https://th.bing.com/th/id/OIP.W7Cd7zfU9WC90xiLtMyn3wHaFS?w=255&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', alt: 'Citadel Sarovar Portico – Lobby' },
  { src: 'https://img.lentlo.com/images/listing-img-96421/w-828.webp', alt: 'Citadel Sarovar Portico – Conference Hall' },
  { src: 'https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3333/x_0,y_260,w_5000,h_2813,r_0,c_crop,q_80,fl_progressive/w_1650,c_fit,f_auto/citadel-sarovar-portico-bangalore/S_15_x8qjnw', alt: 'Citadel Sarovar Portico – Rooms' },
  { src: 'https://tse4.mm.bing.net/th/id/OIP.jZqUD5E-8tDxhhQUAxIGAAHaE9?r=0&w=3326&h=2230&rs=1&pid=ImgDetMain&o=7&rm=3', alt: 'Citadel Sarovar Portico – Restaurant' },
  { src: 'https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3333/x_0,y_522,w_4997,h_2811,r_0,c_crop,q_80,fl_progressive/w_550,f_auto,c_fit/citadel-sarovar-portico-bangalore/King_room3', alt: 'Citadel Sarovar Portico – Suite' },
];

const Venue = () => {
  return (
    <div>
      <Navbar />

      {/* Banner */}
      <div className="relative w-full h-[180px] md:h-[250px] flex flex-col items-center justify-center mt-18">
        <img
          src="/photo1.jpg"
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
        <div className="relative text-center text-white drop-shadow-lg">
          <h1 className="text-2xl md:text-6xl font-bold mb-1">Venue</h1>
          <h2 className="text-sm md:text-2xl font-medium">AIEI 2027</h2>
        </div>
      </div>

      {/* Venue details */}
      <main className="bg-gray-100 py-12 px-4">
        <div className="bg-white shadow-2xl rounded-2xl max-w-5xl mx-auto p-6 md:p-10 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-800 mb-6">
            Citadel Sarovar Portico
          </h2>

          <p className="text-gray-700 text-lg md:text-xl mb-6">
            AIEI 2027 will be hosted at <strong>Citadel Sarovar Portico</strong>, a
            Sarovar Hotels property with comfortable rooms, a restaurant and
            conference facilities for delegates, speakers and attendees.
          </p>

          <p className="text-gray-700 text-lg md:text-xl mb-8">
            <strong>Address:</strong> 41 Seshadri Road, Bengaluru, Karnataka – 560009
          </p>

          {/* Photo gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {venueImages.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="rounded-xl shadow-md object-cover h-48 w-full hover:scale-105 transition-transform duration-300"
              />
            ))}
          </div>

          {/* Map */}
          <div className="rounded-xl overflow-hidden shadow-md mb-8">
            <iframe
              title="Citadel Sarovar Portico Map"
              src="https://www.google.com/maps?q=Citadel+Sarovar+Portico+Seshadri+Road+Bengaluru&output=embed"
              className="w-full h-72 md:h-96 border-0"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Citadel+Sarovar+Portico+Seshadri+Road+Bengaluru"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            Get Directions
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Venue;
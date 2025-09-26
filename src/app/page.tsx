// src/app/page.tsx
import Image from "next/image";
import { Facebook, Instagram, Github } from "lucide-react";

export default function Home() {
  return (
    <main
      className="flex flex-col items-center p-6 min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100"
    >
      {/* Header with Picture Left + Name Right */}
      <header
        className="flex items-center p-6 w-full max-w-3xl text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-md duration-700 ease-in-out transform transition hover:scale-105 hover:shadow-xl"
      >
        <Image
          src="/hero.jpg" 
          alt="My Picture"
          width={100}
          height={100}
          className="rounded-full border-2 border-white shadow-md"
        />
        <h1 className="ml-6 text-3xl font-bold animate-fadeIn">Tayyasar Lali</h1>
      </header>

      {/* Details Section */}
      <section className="flex-1 mt-10 max-w-2xl text-center animate-fadeIn">
        <h2 className="mb-4 text-2xl font-semibold text-gray-800">My Details</h2>
        <p className="mb-2 text-gray-700">
          <strong>My Name:</strong> Tayyasar Lali
        </p>
        <p className="mb-6 text-gray-700">
          <strong>Father Name:</strong> Ahmad Sher Lali
        </p>

        {/* About Me */}
        <h2 className="mb-3 text-xl font-semibold text-gray-800">About Me</h2>
        <p className="text-gray-700 leading-relaxed">
          I am learning AI skills and working on projects to create modern,
          user-friendly and efficient solutions. My goal is to improve my
          knowledge and grow in the field of technology.
        </p>
      </section>

      {/* Footer */}
      <footer
        className="py-6 mt-10 w-full text-white text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-2xl shadow-inner duration-700 ease-in-out transform transition hover:scale-105 hover:shadow-xl"
      >
        <p className="mb-2">📧 Email: tayyasarlali363@gmail.com</p>
        <p className="mb-4">
          💬 WhatsApp:{"03309060621 "}
          <a
            href="https://wa.me/923309060621"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-200"
          >
            Chat with me
          </a>
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6">
          <a
            href="https://facebook.com/tayyasarlali"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition transform hover:scale-125"
          >
            <Facebook size={24} />
          </a>
          <a
            href="https://instagram.com/tayyasarlali"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition transform hover:scale-125"
          >
            <Instagram size={24} />
          </a>
          <a
            href="https://github.com/tayyasarlali"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition transform hover:scale-125"
          >
            <Github size={24} />
          </a>
        </div>
      </footer>
    </main>
  );
}
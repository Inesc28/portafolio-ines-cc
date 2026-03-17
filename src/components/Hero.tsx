import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="min-h-screen relative overflow-hidden flex items-center px-6 bg-[#F6E4EA]"
      onMouseMove={(e) => {
        setMouse({
          x: (e.clientX / window.innerWidth - 0.5) * 40,
          y: (e.clientY / window.innerHeight - 0.5) * 40,
        });
      }}
    >
      <div className="absolute w-[700px] h-[700px] bg-[#F8D6E2] opacity-60 rounded-full blur-2xl animate-floatSlow -top-40 -left-40"></div>
      <div className="absolute w-[600px] h-[600px] bg-[#F3C6D6] opacity-60 rounded-full blur-2xl animate-floatMedium top-40 -right-40"></div>
      <div className="absolute w-[500px] h-[500px] bg-[#F9DCE6] opacity-60 rounded-full blur-2xl animate-floatSlow bottom-[-150px] left-[30%]"></div>
      <div className="absolute w-[400px] h-[400px] bg-[#F2BFD1] opacity-60 rounded-full blur-2xl animate-floatMedium bottom-20 right-[20%]"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
        <div className="space-y-8">
          <p className="tracking-[0.4em] uppercase text-rose-500 text-sm font-semibold">
            Creativa Multipotencial
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-tight">
            <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent">
              Inés Sánchez
            </span>
          </h1>

          <p className="text-lg text-rose-900 max-w-lg">
            Creo contenido visual auténtico que conecta marcas con audiencias
            reales. Colaboro con proyectos de tecnología, apps, eventos y
            lifestyle, transformando ideas en 
            <span className="font-semibold text-rose-500">
              {" "}
              Historias que impactan.
            </span>
          </p>

          <button
            onClick={scrollToContact}
            className="px-10 py-4 rounded-full font-semibold text-white
            bg-gradient-to-r from-rose-500 to-pink-500
            hover:scale-105 transition-all duration-300
            shadow-xl hover:shadow-pink-300/50"
          >
            Trabajemos Juntos
          </button>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="absolute w-[420px] h-[420px] bg-gradient-to-r from-pink-200 to-rose-300 blur-3xl opacity-60 rounded-full"></div>

          <div
            className="relative bg-white/30 backdrop-blur-xl border border-white/40 rounded-[40px] p-4 shadow-2xl"
            style={{
              transform: `translate(${mouse.x}px, ${mouse.y}px)`,
            }}
          >
            <img
              src="./src/assets/ines.jfif"
              alt="Inés Sánchez"
              className="w-[340px] md:w-[380px] rounded-[30px] object-cover"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-rose-500" />
      </div>
    </section>
  );
}

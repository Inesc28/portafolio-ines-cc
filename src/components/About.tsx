import { Sparkles, Zap } from "lucide-react";

export default function About() {
  return (
    <section className="min-h-screen bg-[#F6E4EA] py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 mb-6">
            Sobre Mí
          </h2>
          <div className="h-2 w-40 bg-gradient-to-r from-rose-400 via-pink-400 to-rose-300 rounded-full mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-5 gap-10 mb-16 items-center">
          <div className="md:col-span-3 bg-white/70 backdrop-blur-xl rounded-3xl p-8 md:p-10 shadow-xl border border-white/40">
            <p className="text-lg md:text-xl text-rose-900 leading-relaxed font-medium space-y-6">
              <span className="block">
                Desde niña, el arte ha sido mi forma de expresarme, primero a
                través de la danza. Con el tiempo, el modelaje y los concursos
                de belleza también se convirtieron en espacios donde podía
                mostrar quién soy y cómo veo el mundo. Durante mucho tiempo
                pensé que hacer muchas cosas era una desventaja. Incluso me
                decían que significaba no ser experta en nada. Pero con los años
                entendí que justamente ahí estaba mi mayor fortaleza.
              </span>

              <span className="block">
                Mi superpoder:{" "}
                <span className="font-black text-rose-500">
                  Soy una persona creativa y multipotencial:  
                </span>
                me apasiona explorar, aprender y combinar disciplinas. Hoy esa
                mezcla se ha convertido en mi sello personal, donde el arte se
                encuentra con lo digital, el movimiento con la tecnología y la
                creatividad con la estrategia.
              </span>

              <span className="block">
                Ahora creo contenido visual para marcas, desde videos para
                tecnología y apps hasta proyectos de danza, eventos y lifestyle,
                siempre buscando contar historias auténticas que conecten y
                generen impacto.
              </span>
            </p>
          </div>

          <div className="md:col-span-2 flex justify-center">
            <div className="relative">
              <div className="absolute w-[380px] h-[320px] bg-gradient-to-r from-pink-200 to-rose-300 blur-3xl opacity-60 rounded-full"></div>

              <div className="relative bg-white/30 backdrop-blur-xl border border-white/40 rounded-[40px] p-4 shadow-2xl">
                <div className="w-[350px] h-[500px] rounded-[30px] overflow-hidden">
                  <img
                    src="./src/assets/sobremi.jfif"
                    alt="sobre mi"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/30 rounded-xl mb-4">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black mb-2">Estilo de vida</h3>
            <p className="font-medium opacity-95">
              Contenido educativo, GRWM, blogs, lugares, experiencias, estudios en danza
            </p>
          </div>

          <div className="bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/30 rounded-xl mb-4">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black mb-2">Modelaje</h3>
            <p className="font-medium opacity-95">
              Maquillaje, moda, concursos y campañas visuales impactantes
            </p>
          </div>

          <div className="bg-gradient-to-br from-rose-500 to-pink-400 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/30 rounded-xl mb-4">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black mb-2">Contenido Tech</h3>
            <p className="font-medium opacity-95">
              Videos para marcas tech, apps, eventos tecnológicos e innovación
            </p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 shadow-xl border border-white/40">
          <h3 className="text-2xl font-black text-rose-500 mb-6">
            ¿Qué ofrezco?
          </h3>

          <div className="grid md:grid-cols-2 gap-6 text-rose-900">
            <div className="flex gap-3">
              <span className="text-2xl">🎬</span>
              <div>
                <p className="font-bold">Creación de Videos</p>
                <p className="text-rose-700">
                  Contenido visual impactante y memorable
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-2xl">🎨</span>
              <div>
                <p className="font-bold">Dirección Creativa</p>
                <p className="text-rose-700">
                  Concepto, estética y narrativa visual
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-2xl">💃</span>
              <div>
                <p className="font-bold">Actuación & Movimiento</p>
                <p className="text-rose-700">
                  Presencia en cámara y expresión artística
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <p className="font-bold">Storytelling Visual</p>
                <p className="text-rose-700">
                  Historias que conectan con tu audiencia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

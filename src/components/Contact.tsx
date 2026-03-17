import { Mail, Instagram, Music } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#F6E4EA] py-28 px-6 overflow-hidden"
    >
      <div className="absolute w-[700px] h-[700px] bg-pink-200/50 rounded-full blur-3xl -top-40 -left-40 animate-floatSlow"></div>
      <div className="absolute w-[600px] h-[600px] bg-rose-200/50 rounded-full blur-3xl bottom-[-200px] right-[-100px] animate-floatMedium"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 mb-6">
            Conectemos
          </h2>

          <div className="h-2 w-40 bg-gradient-to-r from-rose-400 via-pink-400 to-rose-300 rounded-full mx-auto mb-8"></div>

          <p className="text-lg md:text-xl text-rose-900 font-medium max-w-2xl mx-auto">
            Abierta a colaboraciones con marcas que valoren la creatividad, la
            tecnología y el storytelling visual.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <motion.a
            href="mailto:ines@example.com"
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition border border-white/40"
          >
            <div className="bg-gradient-to-r from-rose-400 to-pink-400 p-4 rounded-2xl mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>

            <h3 className="font-black text-lg text-rose-900 mb-1">Email</h3>

            <p className="text-rose-700 text-sm">inessanchez.job@gmail.com</p>
          </motion.a>

          <motion.a
            href="https://instagram.com/ines.coro"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition border border-white/40"
          >
            <div className="bg-gradient-to-r from-rose-400 to-pink-400 p-4 rounded-2xl mb-4">
              <Instagram className="w-6 h-6 text-white" />
            </div>

            <h3 className="font-black text-lg text-rose-900 mb-1">Instagram</h3>

            <p className="text-rose-700 text-sm">@ines.coro</p>
          </motion.a>

          <motion.a
            href="https://tiktok.com/@ines.coro_"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition border border-white/40"
          >
            <div className="bg-gradient-to-r from-rose-400 to-pink-400 p-4 rounded-2xl mb-4">
              <Music className="w-6 h-6 text-white" />
            </div>

            <h3 className="font-black text-lg text-rose-900 mb-1">TikTok</h3>

            <p className="text-rose-700 text-sm">@ines.coro_</p>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-rose-400 via-pink-400 to-rose-300 rounded-3xl p-12 text-center shadow-xl"
        >
          <h3 className="text-3xl font-black text-white mb-4">
            Trabajemos Juntos
          </h3>

          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Si representas una marca o proyecto creativo y buscas contenido
            auténtico que conecte con las personas, estaré encantada de
            colaborar contigo.
          </p>

          <a
            className="inline-block bg-white text-rose-500 font-bold px-8 py-4 rounded-xl hover:scale-105 transition shadow-lg"
          >
            Contactar
          </a>
        </motion.div>

        <div className="text-center mt-20 text-sm text-rose-600">
          © 2026 Inés Sánchez · Arte, tecnología y storytelling visual
        </div>
      </div>
    </section>
  );
}

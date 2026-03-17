import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { motion } from "framer-motion";

type VideoCategory = "Todos" | "Colaboraciones" | "Creativa";

interface Project {
  id: number;
  title: string;
  category: VideoCategory[];
  thumbnail: string;
  videoUrl: string;
  description: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Tesla Store",
    category: ["Colaboraciones"],
    thumbnail:
      "./src/assets/tesla.jfif",
    videoUrl: "https://www.instagram.com/reel/DMyYERSP43k/?igsh=MTJ6cDY0YTVnNm5tNA==",
    description: "Contenido para la marca Tesla Store, mostrando sus productos",
  },
  {
    id: 2,
    title: "Salta Park",
    category: ["Colaboraciones"],
    thumbnail:
      "./src/assets/salta.jfif",
    videoUrl: "https://vt.tiktok.com/ZSuxfGn7o/",
    description: "Contenido UGC para Salta Park",
  },
  {
    id: 3,
    title: "InmiJobs - Aqui voy",
    category: ["Creativa"],
    thumbnail:
      "./src/assets/inmi.jfif",
    videoUrl: "https://www.instagram.com/reel/DVrz1dNEQ7X/?igsh=MXYwMGc1OG5yeDIyeA==",
    description: "Contenido para InmiJobs proyecto universitario",
  },
  {
    id: 4,
    title: "Expocode - CUDI",
    category: ["Creativa"],
    thumbnail:
      "./src/assets/cudi.jfif",
    videoUrl: "https://www.instagram.com/reel/DF82Doas7fu/?igsh=ZGo3dmMyY2Y1dzV3",
    description: "Contenido para el evento Expocode de CUDI",
  },
  {
    id: 5,
    title: "GRWM - Desfile Rosa Magic Models",
    category: ["Creativa"],
    thumbnail:
      "./src/assets/magic.jfif",
    videoUrl: "https://www.instagram.com/reel/CkEr8BKgn0Q/?igsh=MWRlejd2OGJndmk1YQ==",
    description: "Asi me arreglo para el desfile rosa de modell magico",
  },
];

export default function ProjectsPremium() {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategory>("Todos");
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const isYouTube = (url: string) =>
    url.includes("youtube.com") || url.includes("youtu.be");

  const handleVideoClick = (url: string) => {
    if (isYouTube(url)) {
      setSelectedVideo(url);
    } else {
      window.open(url, "_blank");
    }
  };

  const filteredProjects = projects.filter(
    (p) => selectedCategory === "Todos" || p.category.includes(selectedCategory)
  );

  return (
    <section className="relative min-h-screen bg-[#F6E4EA] overflow-hidden py-28 px-6">
      <div className="absolute w-[700px] h-[700px] bg-pink-300/40 blur-3xl rounded-full top-[-200px] left-[-200px] animate-pulse"></div>
      <div className="absolute w-[600px] h-[600px] bg-rose-200/40 blur-3xl rounded-full bottom-[-200px] right-[-150px] animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h2 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-transparent bg-clip-text mb-6">
            Mi Universo Creativo
          </h2>
        </motion.div>

        <div className="flex justify-center gap-4 mb-20">
          {["Todos", "Colaboraciones", "Creativa"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as VideoCategory)}
              className={`px-6 py-3 rounded-full ${
                selectedCategory === cat
                  ? "bg-pink-500 text-white"
                  : "bg-white/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              className="group rounded-3xl overflow-hidden bg-white/70 backdrop-blur-xl shadow-xl"
            >
              <div className="relative aspect-video">
                <img
                  src={project.thumbnail}
                  className="w-full h-full object-cover group-hover:scale-110 transition"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition">
                  <button
                    onClick={() => handleVideoClick(project.videoUrl)}
                    className="bg-white p-4 rounded-full"
                  >
                    <Play className="text-rose-500" />
                  </button>

                  {!isYouTube(project.videoUrl) && (
                    <ExternalLink className="text-white w-6 h-6" />
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-rose-900">
                  {project.title}
                </h3>
                <p className="text-sm text-rose-700">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={selectedVideo}
              className="w-full h-full rounded-xl"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
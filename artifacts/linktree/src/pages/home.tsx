import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaXTwitter, FaTiktok, FaYoutube } from "react-icons/fa6";
import avatarImage from "@assets/generated_images/avatar.jpg";

const SOCIAL_LINKS = [
  {
    id: "instagram",
    name: "Instagram",
    url: "https://instagram.com/mishayasha0",
    icon: FaInstagram,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://linkedin.com/in/mishayasha0",
    icon: FaLinkedin,
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    url: "https://x.com/mishayasha0",
    icon: FaXTwitter,
  },
  {
    id: "tiktok",
    name: "TikTok",
    url: "https://tiktok.com/@mishayasha0",
    icon: FaTiktok,
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://youtube.com/@mishayasha0",
    icon: FaYoutube,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center py-16 px-6 sm:px-8">
      {/* Background ambient noise overlay for texture */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0 mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-50">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      <div className="w-full max-w-[420px] flex flex-col items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="relative"
        >
          {/* Subtle glow behind avatar */}
          <div className="absolute inset-0 rounded-full bg-white/20 blur-xl scale-110"></div>
          
          <img
            src={avatarImage}
            alt="Misha Yasha Avatar"
            className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-full border-2 border-white/30 shadow-2xl relative z-10"
            data-testid="img-avatar"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="mt-6 flex flex-col items-center text-center"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-1" data-testid="text-username">
            Misha Yasha
          </h1>
          <p className="text-lg font-medium text-white/80 tracking-wide mb-3" data-testid="text-handle">
            @mishayasha0
          </p>
          <p className="text-base text-white/90 font-medium" data-testid="text-bio">
            Find me everywhere ✨
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.3 },
            },
          }}
          className="w-full mt-10 space-y-4"
        >
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glass-button relative w-full h-16 flex items-center justify-center rounded-full text-white font-semibold text-lg overflow-hidden group"
                data-testid={`link-${link.id}`}
              >
                {/* Hover shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
                
                <div className="absolute left-6 flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                  <Icon className="w-5 h-5 drop-shadow-sm" />
                </div>
                <span className="tracking-wide">{link.name}</span>
              </motion.a>
            );
          })}
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-sm text-white/50 font-medium tracking-wider"
        >
          © 2026 Misha Yasha
        </motion.footer>
      </div>
    </main>
  );
}

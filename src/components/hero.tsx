import { Download, ArrowDown, ExternalLink } from 'lucide-react'

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden p-4">
      <div className="absolute inset-0 bg-dark">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-electric-blue/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-electric-blue/10 blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        <motion.h1
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          animate={{ opacity: [0, 1], y: [20, 0] }}
          transition={{ delay: 0.2 }}
        >
          I turn complex problems into intelligent systems.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
          animate={{ opacity: [0, 1], y: [20, 0] }}
          transition={{ delay: 0.4 }}
        >
          Forward Deployed Engineer building production-ready solutions across Data, Software and AI.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            className="px-6 py-3 bg-electric-blue text-dark font-medium rounded-lg hover:bg-electric-blue/90 transition-colors"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ delay: 0.6 }}
            onClick={() => window.scrollTo({ top: 0 })}
          >
            Explore my work
          </motion.button>

          <motion.button
            className="px-6 py-3 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ delay: 0.8 }}
            onClick={() => window.open('/bello-altine-cv.pdf', '_blank')}
          >
            Download CV
          </motion.button>
        </div>
      </div>

      <div className="absolute top-0 right-0 opacity-20">
        <p className="text-4xl font-bold">Available</p>
      </div>
    </section>
  )
}

import { Download } from 'lucide-react'

export const DownloadCV = () => {
  return (
    <div className="mt-12 text-center">
      <button className="px-6 py-3 bg-electric-blue/10 text-white rounded-lg border border-white/20 hover:bg-white/5 transition-colors">
        <Download className="mr-2 h-5 w-5" />
        Download CV
      </button>
    </div>
  )
}

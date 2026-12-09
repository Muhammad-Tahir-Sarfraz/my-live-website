import { useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import VideoModal from './VideoModal'

// One stylesheet per project (src/styles/projects/<id>.css), loaded here so a card gets its own brand colours.
import '../styles/projects/triofy-fashion.css'
import '../styles/projects/urban-jungle.css'
import '../styles/projects/restaurant.css'
import '../styles/projects/markia.css'
import '../styles/projects/portfolio.css'

export default function ProjectCard({ project }) {
  const [playing, setPlaying] = useState(false)
  const { id, title, description, image, video, url } = project

  return (
    <article className={`project-${id} flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-black shadow-sm`}>
      <img src={image} alt={`${description} shown on laptop, tablet and phone`} loading="lazy" className="project-card__image aspect-[4/3] w-full bg-neutral-100 object-contain p-4" />
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-neutral-600">{description}</p>
        <div className="mt-auto pt-4">
          {video ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="project-card__btn inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Watch demo <Play size={16} aria-hidden="true" />
            </button>
          ) : url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__btn inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              View project <ArrowRight size={16} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
      {playing && <VideoModal src={video} title={title} onClose={() => setPlaying(false)} />}
    </article>
  )
}

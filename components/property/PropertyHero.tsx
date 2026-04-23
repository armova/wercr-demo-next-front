'use client'

import { useState } from 'react'
import { PropertyFile } from '@/types/property'

interface PropertyHeroProps {
  images: PropertyFile[]
  title: string
  directusUrl: string
}

export default function PropertyHero({ images, title, directusUrl }: PropertyHeroProps) {
  const [activeIdx, setActiveIdx] = useState(0)

  if (!images || images.length === 0) return null

  const mainImage = images[activeIdx]

  return (
    <div className="w-full">
      {/* Main large image */}
      <div className="relative max-w-full h-[520px] overflow-hidden bg-gray-100">
        <img
          key={mainImage.directus_files_id}
          src={`${directusUrl}/assets/${mainImage.directus_files_id}`}
          alt={`${title} - imagen principal`}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1 scrollbar-hide">
          {images.map((file, idx) => (
            <button
              key={file.id}
              onClick={() => setActiveIdx(idx)}
              className={`flex-shrink-0 w-24 h-16 overflow-hidden rounded transition-all duration-200 border-2 ${
                idx === activeIdx
                  ? 'border-black opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-90'
              }`}
            >
              <img
                src={`${directusUrl}/assets/${file.directus_files_id}`}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

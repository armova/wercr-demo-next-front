'use client'

import { useState } from 'react'
import { PropertyFile } from '@/types/property'

interface PropertyGalleryProps {
  images: PropertyFile[]
  directusUrl: string
}

export default function PropertyGallery({ images, directusUrl }: PropertyGalleryProps) {
  const [startIdx, setStartIdx] = useState(0)
  const visible = 3

  if (!images || images.length === 0) return null

  const canPrev = startIdx > 0
  const canNext = startIdx + visible < images.length

  const prev = () => canPrev && setStartIdx(startIdx - 1)
  const next = () => canNext && setStartIdx(startIdx + 1)

  const visibleImages = images.slice(startIdx, startIdx + visible)

  return (
    <div className="max-w-5xl mx-auto px-6 pb-16">
      <div className="relative">
        {/* Images row */}
        <div className="grid grid-cols-3 gap-3">
          {visibleImages.map((file, idx) => (
            <div key={file.id} className="overflow-hidden rounded-sm">
              <img
                src={`${directusUrl}/assets/${file.directus_files_id}`}
                alt={`Gallery ${startIdx + idx + 1}`}
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
          {/* Fill empty slots */}
          {visibleImages.length < visible &&
            Array.from({ length: visible - visibleImages.length }).map((_, i) => (
              <div key={`empty-${i}`} className="h-56 bg-gray-100 rounded-sm" />
            ))}
        </div>

        {/* Navigation arrows */}
        {images.length > visible && (
          <div className="flex justify-center gap-4 mt-4">
            <button
              onClick={prev}
              disabled={!canPrev}
              className={`w-8 h-8 flex items-center justify-center border rounded-full text-sm transition ${
                canPrev
                  ? 'border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white'
                  : 'border-gray-300 text-gray-300 cursor-not-allowed'
              }`}
            >
              ‹
            </button>
            <button
              onClick={next}
              disabled={!canNext}
              className={`w-8 h-8 flex items-center justify-center border rounded-full text-sm transition ${
                canNext
                  ? 'border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white'
                  : 'border-gray-300 text-gray-300 cursor-not-allowed'
              }`}
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

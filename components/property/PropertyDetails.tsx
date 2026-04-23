import { Property } from '@/types/property'

interface PropertyDetailsProps {
  property: Property
}

export default function PropertyDetails({ property }: PropertyDetailsProps) {
  const amenities = Array.isArray(property.amenities)
    ? property.amenities
    : typeof property.amenities === 'string'
    ? (property.amenities as string).split(',').map((a: string) => a.trim())
    : []

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 font-sans">

      {/* Header row: ID + For Sale tag + Price */}
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm font-bold text-gray-800 tracking-wide uppercase">
          ID # {property.id.slice(0, 7).toUpperCase()}
        </p>
        <p className="text-sm font-bold text-gray-800 uppercase tracking-widest">For Sale</p>
      </div>

      {/* Title + Price */}
      <div className="flex items-start justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
        <p className="text-3xl font-bold text-emerald-600 whitespace-nowrap ml-4">
          ${property.price?.toLocaleString()}
        </p>
      </div>

      {/* Details grid table — matches the design exactly */}
      <div className="border border-[#e040a0] w-full">
        {/* Row 1 */}
        <div className="grid grid-cols-2 border-b border-[#e040a0]">
          <div className="p-4 border-r border-[#e040a0]">
            <span className="font-bold text-sm">Bedrooms:</span>{' '}
            <span className="text-sm">{property.bedrooms ?? '—'}</span>
          </div>
          <div className="p-4">
            <span className="font-bold text-sm">Bathrooms:</span>{' '}
            <span className="text-sm">{property.bathrooms ?? '—'}</span>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-2 border-b border-[#e040a0]">
          <div className="p-4 border-r border-[#e040a0]">
            <span className="font-bold text-sm">Construction Area:</span>{' '}
            <span className="text-sm">{property.construction_area ?? '—'} m²</span>
          </div>
          <div className="p-4">
            <span className="font-bold text-sm">Amenities:</span>{' '}
            <span className="text-sm">{amenities.join(', ') || '—'}</span>
          </div>
        </div>

        {property.description && (
          <div className="grid grid-cols-2">
            <div className="p-4 border-r border-[#e040a0]">
              <span className="font-bold text-sm">Key Features:</span>{' '}
              <span className="text-sm">{amenities.join(', ') || '—'}</span>
            </div>
            <div className="p-4" />
          </div>
        )}
      </div>

      {/* Full description below */}
      {property.description && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{property.title}</h2>
          <p className="text-gray-700 leading-relaxed text-justify">{property.description}</p>
        </div>
      )}
    </div>
  )
}

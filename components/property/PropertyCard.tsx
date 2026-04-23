import Link from 'next/link'
import { Property } from '@/types/property'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface PropertyCardProps {
  property: Property
  directusUrl: string
}

export default function PropertyCard({ property, directusUrl }: PropertyCardProps) {
  const mainImage = property.property_files?.find(f => f.sort === 0)
  const imageUrl = mainImage ? `${directusUrl}/assets/${mainImage.directus_files_id}` : null

  return (
    <Link href={`/property/${property.id}`}>
      <Card className="cursor-pointer hover:shadow-lg transition-shadow duration-200">
        {imageUrl && (
          <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
            <img
              src={imageUrl}
              alt={property.title || 'Property image'}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <CardHeader>
          <CardTitle className="text-lg">{property.title || 'Untitled Property'}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-2xl font-bold text-emerald-600">
              ${property.price?.toLocaleString() || 'Price not available'}
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="font-medium">Bedrooms:</span> {property.bedrooms || '—'}
              </div>
              <div>
                <span className="font-medium">Bathrooms:</span> {property.bathrooms || '—'}
              </div>
              <div className="col-span-2">
                <span className="font-medium">Area:</span> {property.construction_area || '—'} m²
              </div>
            </div>
            {property.description && (
              <p className="text-sm text-gray-600 line-clamp-2">
                {property.description}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Property } from '@/types/property'
import PropertyHero from '@/components/property/PropertyHero'
import PropertyDetails from '@/components/property/PropertyDetails'
import PropertyGallery from '@/components/property/PropertyGallery'

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('property')
    .select(`
      id, title, price, description,
      bedrooms, bathrooms, construction_area, amenities,
      property_files (
        id, directus_files_id, property_id, sort
      )
    `)
    .eq('id', id)
    .single()

  if (error || !data) return notFound()

  const property = data as Property
  const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL!

  const images = property.property_files
    ?.filter((f) => f.property_id !== null)
    ?.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0))

  return (
    <main className="min-h-screen bg-white">
      {/* Back link */}
      <div className="max-w-5xl mx-auto px-6 pt-6">
        <a
          href="/"
          className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          ← Volver a propiedades
        </a>
      </div>

      {/* Hero: main image + thumbnails */}
      <div className="max-w-5xl mx-auto px-6 mt-4">
        <PropertyHero
          images={images ?? []}
          title={property.title ?? ''}
          directusUrl={directusUrl}
        />
      </div>

      {/* Details table + description */}
      <PropertyDetails property={property} />

      {/* Gallery slider */}
      <PropertyGallery
        images={images ?? []}
        directusUrl={directusUrl}
      />
    </main>
  )
}

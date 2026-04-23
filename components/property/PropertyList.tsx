import { createClient } from '@/lib/supabase/server'
import { Property } from '@/types/property'
import PropertyCard from './PropertyCard'

async function getProperties(): Promise<Property[]> {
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
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching properties:', error)
    return []
  }

  return data as Property[]
}

export default async function PropertyList() {
  const properties = await getProperties()
  const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL!

  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No properties available at the moment.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard 
          key={property.id} 
          property={property} 
          directusUrl={directusUrl}
        />
      ))}
    </div>
  )
}

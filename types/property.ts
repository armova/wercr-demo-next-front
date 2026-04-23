export type PropertyFile = {
  id: number
  property_id: string
  directus_files_id: string
  sort: number
}

export type Property = {
  id: string
  title: string | null
  price: number | null
  description: string | null
  bedrooms: number | null
  bathrooms: number | null
  construction_area: number | null
  amenities: string[] | null
  property_files: PropertyFile[]
}
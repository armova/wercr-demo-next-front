import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Property } from "@/types/property";
import { BedDouble, Bath, Maximize2 } from "lucide-react";

async function PropertiesList() {
  const supabase = await createClient();

  const { data: properties, error } = await supabase
    .from("property")
    .select(
      `
      id, title, price, bedrooms, bathrooms, construction_area,
      property_files (
        id, directus_files_id, property_id, sort
      )
    `,
    )
    .order("sort", { referencedTable: "property_files", ascending: true });

  console.log("DATA:", JSON.stringify(properties, null, 2));
  console.log("ERROR:", error);

  if (error) console.error(error);

  const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {(properties as Property[])?.map((property) => {
        // Primera imagen de la galería (ignorar las que no tienen property_id)
        const firstImage = property.property_files
          ?.filter((f) => f.property_id !== null)
          ?.sort((a, b) => a.sort - b.sort)[0];

        const imageUrl = firstImage
          ? `${directusUrl}/assets/${firstImage.directus_files_id}`
          : null;

        return (
          <Link key={property.id} href={`/property/${property.id}`}>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow hover:shadow-lg transition cursor-pointer">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={property.title ?? "Propiedad"}
                  className="w-full h-52 object-cover"
                />
              ) : (
                <div className="w-full h-52 bg-gray-100 flex items-center justify-center text-gray-400">
                  Sin imagen
                </div>
              )}
              <div className="flex justify-between px-4 pt-4">
                <h2 className="text-lg font-semibold">{property.title}</h2>
                <p className="text-emerald-600 font-bold mt-1">
                  ${property.price?.toLocaleString()}
                </p>
              </div>
              <div className="flex justify-between px-4 pb-4 text-sm text-gray-600">
                <p className="flex items-center gap-1">
                  <BedDouble size={16} className="text-gray-400" />
                  {property.bedrooms} habitaciones
                </p>
                <p className="flex items-center gap-1">
                  <Bath size={16} className="text-gray-400" />
                  {property.bathrooms} baños
                </p>
                <p className="flex items-center gap-1">
                  <Maximize2 size={16} className="text-gray-400" />
                  {property.construction_area} m²
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Propiedades disponibles</h1>
      <Suspense
        fallback={
          <div className="text-center py-10">Cargando propiedades...</div>
        }
      >
        <PropertiesList />
      </Suspense>
    </main>
  );
}

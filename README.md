# Property Listings Frontend

Aplicación web para mostrar propiedades inmobiliarias sin requerir autenticación.

## 🚀 Características

- **Listado de propiedades** sin necesidad de login
- **Cards interactivos** con información básica de propiedades
- **Detalles completos** al hacer clic en cualquier propiedad
- **Diseño responsivo** con Tailwind CSS
- **Imágenes optimizadas** desde Directus CDN
- **Sin autenticación requerida** para visualizar propiedades

## 📋 Requisitos

- Node.js 18+ 
- npm, yarn o pnpm
- Acceso a Supabase y Directus

## 🛠️ Instalación Rápida

### 1. Clonar el repositorio
```bash
git clone <URL_DEL_REPOSITORIO>
cd wercr-demo-next-front
```

### 2. Instalar dependencias
```bash
npm install
# o
yarn install
# o
pnpm install
```

### 3. Configurar variables de entorno
Copia el archivo `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales:

```env
# Configuración de Supabase
NEXT_PUBLIC_SUPABASE_URL=aqui_se_pone_la_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=aqui_se_pone_la_key

# Configuración de Directus (para imágenes)
NEXT_PUBLIC_DIRECTUS_URL=aqui_se_pone_la_url_de_directus
```

**¿Dónde obtener las credenciales?**

- **Supabase:** Ve a tu proyecto → Settings → API
  - `NEXT_PUBLIC_SUPABASE_URL`: Project URL
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: publishable key

- **Directus:** URL de tu instancia de Directus

### 4. Ejecutar la aplicación
```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

## 📁 Estructura del Proyecto

```
├── app/
│   ├── page.tsx              # Página principal con listado de propiedades
│   ├── property/[id]/page.tsx # Detalles de propiedad individual
│   └── layout.tsx            # Layout principal
├── components/
│   ├── property/
│   │   ├── PropertyCard.tsx  # Card individual de propiedad
│   │   ├── PropertyList.tsx  # Listado completo de propiedades
│   │   ├── PropertyHero.tsx   # Galería principal de imágenes
│   │   ├── PropertyDetails.tsx # Tabla de detalles
│   │   └── PropertyGallery.tsx # Galería de imágenes
│   └── ui/                   # Componentes UI reutilizables
├── lib/
│   ├── supabase/
│   │   ├── client.ts         # Cliente Supabase (browser)
│   │   └── server.ts         # Cliente Supabase (server)
│   └── utils.ts              # Utilidades varias
└── types/
    └── property.ts           # Tipos TypeScript para propiedades
```

## 🏠 Funcionalidades

### Listado Principal
- Muestra todas las propiedades disponibles
- Cards con imagen, precio, habitaciones, baños y área
- Diseño responsivo (1, 2 o 3 columnas según pantalla)
- Click en card → página de detalles

### Detalles de Propiedad
- Galería de imágenes con navegación
- Tabla completa de características
- Descripción detallada
- Botón para volver al listado

## 🔧 Configuración Adicional

### Base de Datos
Asegúrate que tu tabla `property` en Supabase tenga la siguiente estructura:

```sql
property (
  id: uuid (primary key)
  title: text
  price: numeric
  description: text
  bedrooms: integer
  bathrooms: integer
  construction_area: numeric
  amenities: text[]
  created_at: timestamp
)

property_files (
  id: integer (primary key)
  property_id: uuid (foreign key)
  directus_files_id: text
  sort: integer
)
```

### Personalización
- **Colores y estilos:** Modifica `tailwind.config.ts`
- **Componentes UI:** Usa shadcn/ui en `components/ui/`
- **Layout:** Edita `app/layout.tsx`

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en Vercel
3. Haz deploy automáticamente

### Otros proveedores
1. Build del proyecto: `npm run build`
2. Sube la carpeta `out` o `.next`
3. Configura las variables de entorno

## 🤝 Contribuir

1. Fork del proyecto
2. Crear rama: `git checkout -b feature/nueva-funcionalidad`
3. Commits: `git commit -m "Agrega nueva funcionalidad"`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Pull Request

## 📝 Notas

- **Sin autenticación:** La aplicación no requiere login para funcionar
- **Optimización:** Las imágenes se cargan desde Directus CDN
- **Performance:** Usa Next.js App Router para mejor rendimiento
- **Responsive:** Funciona en móviles, tablets y desktop

## 🐛 Problemas Comunes

**Error: "No properties available"**
- Revisa las credenciales de Supabase en `.env.local`
- Verifica que la tabla `property` tenga datos
- Confirma que los RLS policies permitan lectura pública

**Error: "Images not loading"**
- Verifica `NEXT_PUBLIC_DIRECTUS_URL` en `.env.local`
- Confirma que los IDs de archivos en `property_files` sean correctos

## Feedback and issues

Please file feedback and issues over on the [Supabase GitHub org](https://github.com/supabase/supabase/issues/new/choose).

## More Supabase examples

- [Next.js Subscription Payments Starter](https://github.com/vercel/nextjs-subscription-payments)
- [Cookie-based Auth and the Next.js 13 App Router (free course)](https://youtube.com/playlist?list=PL5S4mPUpp4OtMhpnp93EFSo42iQ40XjbF)
- [Supabase Auth and the Next.js App Router](https://github.com/supabase/supabase/tree/master/examples/auth/nextjs)

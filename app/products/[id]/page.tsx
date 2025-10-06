import { Suspense } from "react"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Star } from "lucide-react"
import { getProduct } from "@/lib/api"
import { Header } from "@/components/header"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

function ProductDetailSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Skeleton className="aspect-square w-full" />
      <div className="space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-40" />
      </div>
    </div>
  )
}

async function ProductDetail({ id }: { id: string }) {
  try {
    const product = await getProduct(id)

    return (
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            fill
            className="object-contain p-8"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <Badge variant="secondary" className="mb-3">
              {product.category}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-balance lg:text-4xl">{product.title}</h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center">
              <Star className="h-5 w-5 fill-primary text-primary" />
              <span className="ml-1 font-medium">{product.rating.rate}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.rating.count} reviews)</span>
          </div>

          <div className="text-3xl font-bold">${product.price.toFixed(2)}</div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-4">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    )
  } catch (error) {
    notFound()
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<ProductDetailSkeleton />}>
          <ProductDetail id={id} />
        </Suspense>
      </main>
    </div>
  )
}

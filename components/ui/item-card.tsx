"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Download, User, Check } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useState } from "react"

interface ItemCardProps {
  id: string
  title: string
  description: string
  category: string
  price: number
  seller: string
  rating: number
  downloads: number
  image: string
  variant?: "default" | "featured"
}

export function ItemCard({
  id,
  title,
  description,
  category,
  price,
  seller,
  rating,
  downloads,
  image,
  variant = "default",
}: ItemCardProps) {
  const categoryColors = {
    prompts: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    workflows: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    agents: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  }

  const { addToCart } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart({
      id,
      title,
      price,
      image: image || "/placeholder.svg",
      seller,
      category,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <Card
      className={`group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${variant === "featured" ? "border-primary/20 ring-1 ring-primary/10" : ""} h-full flex flex-col`}
    >
      <CardContent className="p-0 flex-1">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            width={400}
            height={240}
            className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <Badge
            className={`absolute top-2 sm:top-3 left-2 sm:left-3 text-xs ${categoryColors[category as keyof typeof categoryColors]}`}
          >
            {category}
          </Badge>
          {variant === "featured" && (
            <Badge className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-primary text-xs">Featured</Badge>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-4 sm:p-6 flex-1 flex flex-col">
          <h3 className="font-semibold text-base sm:text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-xs sm:text-sm mb-4 line-clamp-2 flex-1">{description}</p>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3 flex-shrink-0" />
              <span className="truncate max-w-[80px] sm:max-w-none">{seller}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 flex-shrink-0" />
              <span>{rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Download className="h-3 w-3 flex-shrink-0" />
              <span>{downloads.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 sm:p-6 pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-2">
        <div className="text-xl sm:text-2xl font-bold text-primary">${price}</div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm" asChild className="flex-1 sm:flex-none text-xs sm:text-sm bg-transparent">
            <Link href={`/item/${id}`}>View Details</Link>
          </Button>
          <Button
            size="sm"
            className={`flex-1 sm:flex-none text-xs sm:text-sm transition-all duration-300 ${
              isAdded ? "bg-green-600 hover:bg-green-700" : ""
            }`}
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            {isAdded ? (
              <>
                <Check className="h-3 w-3 mr-1" />
                Added!
              </>
            ) : (
              "Add to Cart"
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

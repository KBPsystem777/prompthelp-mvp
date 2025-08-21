"use client"

import { useState, useEffect } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Star,
  Download,
  User,
  ShoppingCart,
  Heart,
  Share2,
  CreditCard,
  Wallet,
  CheckCircle,
  Loader2,
} from "lucide-react"
import { mockData } from "@/lib/config"
import { useCart } from "@/lib/cart-context"

interface ItemPageProps {
  params: Promise<{
    id: string
  }>
}

export default function ItemPage({ params }: ItemPageProps) {
  const [id, setId] = useState<string>("")
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [purchaseStep, setPurchaseStep] = useState<"payment" | "processing" | "success">("payment")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [showAddedToCart, setShowAddedToCart] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    params.then(resolvedParams => {
      setId(resolvedParams.id)
    })
  }, [params])

  const allItems = [...mockData.featuredItems, ...mockData.allItems]
  const item = id ? allItems.find((item) => item.id === id) : null

  if (!id || !item) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Item not found</h1>
            <p className="text-muted-foreground">The item you're looking for doesn't exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleBuyNow = () => {
    setShowPurchaseModal(true)
    setPurchaseStep("payment")
  }

  const handlePurchase = async () => {
    setIsProcessing(true)
    setPurchaseStep("processing")

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setPurchaseStep("success")
    setIsProcessing(false)
  }

  const resetPurchaseFlow = () => {
    setShowPurchaseModal(false)
    setPurchaseStep("payment")
    setPaymentMethod("card")
    setIsProcessing(false)
  }

  const categoryColors = {
    prompts: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    workflows: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    agents: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  }

  const handleAddToCart = () => {
    const cartItem = {
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      seller: item.seller,
      category: item.category,
    }

    addToCart(cartItem)
    setShowAddedToCart(true)

    // Hide the notification after 3 seconds
    setTimeout(() => {
      setShowAddedToCart(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {showAddedToCart && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-right">
          <CheckCircle className="h-4 w-4" />
          <span>Added to cart!</span>
        </div>
      )}

      <main className="flex-1">
        <div className="container py-6 sm:py-8 px-4 sm:px-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
            {/* Main Content */}
            <div className="xl:col-span-2 space-y-6">
              {/* Header Info */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge className={categoryColors[item.category as keyof typeof categoryColors]}>
                    {item.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{item.rating}</span>
                    <span>•</span>
                    <Download className="h-3 w-3" />
                    <span>{item.downloads.toLocaleString()} downloads</span>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">{item.title}</h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{item.description}</p>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="font-medium">{item.seller}</span>
                  </div>
                  <Separator orientation="vertical" className="h-4 hidden sm:block" />
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-bold text-purple-600">${item.price}</span>
                  </div>
                </div>

                {/* Mobile Actions */}
                <div className="xl:hidden space-y-3">
                  <Button size="lg" className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700" onClick={handleAddToCart}>
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button size="lg" variant="outline" className="w-full" onClick={handleBuyNow}>
                    Buy Now
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="flex-1">
                      <Heart className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative overflow-hidden rounded-lg bg-muted">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  width={800}
                  height={400}
                  className="w-full h-48 sm:h-64 lg:h-96 object-cover"
                />
              </div>

              {/* Description Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="leading-relaxed">
                    This comprehensive {item.category.slice(0, -1)} provides everything you need to get started with AI
                    automation. Built by industry experts and tested in real-world scenarios.
                  </p>
                  <p>
                    <strong>What's included:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Complete setup instructions</li>
                    <li>Customizable templates</li>
                    <li>Integration guides</li>
                    <li>Best practices documentation</li>
                    <li>Community support access</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden xl:block space-y-6">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2 text-purple-600">${item.price}</div>
                      <p className="text-sm text-muted-foreground">One-time purchase</p>
                    </div>

                    <div className="space-y-3">
                      <Button size="lg" className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700" onClick={handleAddToCart}>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button size="lg" variant="outline" className="w-full" onClick={handleBuyNow}>
                        Buy Now
                      </Button>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="flex-1">
                        <Heart className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Seller Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium">{item.seller}</div>
                      <div className="text-sm text-muted-foreground">Verified Seller</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium">Rating</div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{item.rating}/5.0</span>
                      </div>
                    </div>
                    <div>
                      <div className="font-medium">Sales</div>
                      <div className="text-muted-foreground">{item.downloads.toLocaleString()}</div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
                        Save
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Seller Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium">{item.seller}</div>
                      <div className="text-sm text-muted-foreground">Verified Seller</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium">Rating</div>
                      <div className="text-muted-foreground">{item.rating}/5.0</div>
                    </div>
                    <div>
                      <div className="font-medium">Sales</div>
                      <div className="text-muted-foreground">{item.downloads.toLocaleString()}</div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Dialog open={showPurchaseModal} onOpenChange={setShowPurchaseModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {purchaseStep === "payment" && "Complete Your Purchase"}
                {purchaseStep === "processing" && "Processing Payment"}
                {purchaseStep === "success" && "Purchase Complete!"}
              </DialogTitle>
            </DialogHeader>

            {purchaseStep === "payment" && (
              <div className="space-y-6">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{item.title}</span>
                    <span className="font-bold">${item.price}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer">
                        <CreditCard className="h-4 w-4" />
                        Credit Card
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="paypal" id="paypal" />
                      <Label htmlFor="paypal" className="flex items-center gap-2 cursor-pointer">
                        <Wallet className="h-4 w-4" />
                        PayPal
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="name">Cardholder Name</Label>
                      <Input id="name" placeholder="John Doe" />
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setShowPurchaseModal(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handlePurchase} className="flex-1">
                    Complete Purchase
                  </Button>
                </div>
              </div>
            )}

            {purchaseStep === "processing" && (
              <div className="text-center py-8">
                <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
                <h3 className="text-lg font-medium mb-2">Processing your payment...</h3>
                <p className="text-muted-foreground">Please don't close this window</p>
              </div>
            )}

            {purchaseStep === "success" && (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                <h3 className="text-lg font-medium mb-2">Payment Successful!</h3>
                <p className="text-muted-foreground mb-6">
                  You now have access to <strong>{item.title}</strong>
                </p>
                <div className="space-y-3">
                  <Button className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Now
                  </Button>
                  <Button variant="outline" onClick={resetPurchaseFlow} className="w-full bg-transparent">
                    Continue Shopping
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </div>
  )
}

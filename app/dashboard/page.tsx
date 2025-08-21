"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Upload, Edit, Trash2, Eye, DollarSign, Download, Star } from "lucide-react"
import { siteConfig } from "@/lib/config"

export default function DashboardPage() {
  const [uploads, setUploads] = useState([
    {
      id: "1",
      title: "My Custom Workflow",
      category: "workflows",
      price: 99,
      status: "published",
      downloads: 45,
      rating: 4.6,
      earnings: 4455,
    },
    {
      id: "2",
      title: "Advanced Prompts Pack",
      category: "prompts",
      price: 29,
      status: "draft",
      downloads: 0,
      rating: 0,
      earnings: 0,
    },
  ])

  const [newItem, setNewItem] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    file: null as File | null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newItem.title || !newItem.description || !newItem.category || !newItem.price) {
      return
    }

    const item = {
      id: String(uploads.length + 1),
      title: newItem.title,
      category: newItem.category,
      price: Number.parseInt(newItem.price),
      status: "draft" as const,
      downloads: 0,
      rating: 0,
      earnings: 0,
    }

    setUploads([...uploads, item])
    setNewItem({ title: "", description: "", category: "", price: "", file: null })
  }

  const totalEarnings = uploads.reduce((sum, item) => sum + item.earnings, 0)
  const totalDownloads = uploads.reduce((sum, item) => sum + item.downloads, 0)
  const publishedItems = uploads.filter((item) => item.status === "published").length

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">Seller Dashboard</h1>
            <p className="text-lg text-muted-foreground">Manage your AI prompts, workflows, and agents</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-muted-foreground">Total Earnings</span>
                </div>
                <div className="text-2xl font-bold">${totalEarnings.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2">
                  <Download className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-muted-foreground">Total Downloads</span>
                </div>
                <div className="text-2xl font-bold">{totalDownloads.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium text-muted-foreground">Published Items</span>
                </div>
                <div className="text-2xl font-bold">{publishedItems}</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-muted-foreground">Avg Rating</span>
                </div>
                <div className="text-2xl font-bold">4.6</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="items" className="space-y-6">
            <TabsList>
              <TabsTrigger value="items">My Items</TabsTrigger>
              <TabsTrigger value="upload">Upload New</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="items" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">My Items</h2>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Item
                </Button>
              </div>

              <div className="space-y-4">
                {uploads.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg">{item.title}</h3>
                            <Badge variant={item.status === "published" ? "default" : "secondary"}>{item.status}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Category: {item.category}</span>
                            <span>Price: ${item.price}</span>
                            <span>Downloads: {item.downloads}</span>
                            <span>Rating: {item.rating}/5</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="upload" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload New Item</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        value={newItem.title}
                        onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                        placeholder="Enter item title"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newItem.description}
                        onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                        placeholder="Describe your item..."
                        rows={4}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select
                          value={newItem.category}
                          onValueChange={(value) => setNewItem({ ...newItem, category: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {siteConfig.categories.map((category) => (
                              <SelectItem key={category.id} value={category.id}>
                                {category.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="price">Price ($)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={newItem.price}
                          onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                          placeholder="0"
                          min="0"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="file">Upload File</Label>
                      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Drag and drop your files here, or click to browse
                        </p>
                        <Input
                          id="file"
                          type="file"
                          className="hidden"
                          onChange={(e) => setNewItem({ ...newItem, file: e.target.files?.[0] || null })}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => document.getElementById("file")?.click()}
                        >
                          Choose File
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button type="submit">Save as Draft</Button>
                      <Button type="button" variant="outline">
                        Publish
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Analytics dashboard coming soon. Track your sales, downloads, and performance metrics.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}

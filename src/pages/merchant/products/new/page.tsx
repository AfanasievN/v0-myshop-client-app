"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/shared/ui/shadcn/button"
import { Input } from "@/shared/ui/shadcn/input"
import { Label } from "@/shared/ui/shadcn/label"
import { Textarea } from "@/shared/ui/shadcn/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/shadcn/select"
import { Switch } from "@/shared/ui/shadcn/switch"
import { Alert, AlertDescription } from "@/shared/ui/shadcn/alert"
import { ArrowLeft, Upload, Loader2 } from "lucide-react"
import Link from "next/link"

export default function NewProductPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    originalPrice: "",
    category: "",
    inStock: true,
    imageUrl: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // In real app, this would save to database
    console.log("Creating product:", formData)

    setIsLoading(false)
    router.push("/merchant/products")
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/merchant/products">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-hero font-bold text-foreground">Добавить товар</h1>
          <p className="text-subtitle text-muted-foreground">Создайте новый товар для вашего магазина</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-header-2">Основная информация</CardTitle>
                <CardDescription className="text-caption">Основные данные о товаре</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-main">
                    Название товара *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Введите название товара"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="text-main"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-main">
                    Описание *
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Подробное описание товара"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    required
                    rows={4}
                    className="text-main"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-main">
                    Категория *
                  </Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите категорию" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electronics">Электроника</SelectItem>
                      <SelectItem value="clothing">Одежда</SelectItem>
                      <SelectItem value="home-garden">Дом и сад</SelectItem>
                      <SelectItem value="sports">Спорт</SelectItem>
                      <SelectItem value="beauty">Красота</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-header-2">Изображения</CardTitle>
                <CardDescription className="text-caption">Добавьте фотографии товара</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl" className="text-main">
                      URL изображения
                    </Label>
                    <Input
                      id="imageUrl"
                      placeholder="https://example.com/image.jpg"
                      value={formData.imageUrl}
                      onChange={(e) => handleInputChange("imageUrl", e.target.value)}
                      className="text-main"
                    />
                  </div>

                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                    <div className="mt-4">
                      <Button type="button" variant="outline">
                        Загрузить изображения
                      </Button>
                      <p className="mt-2 text-caption text-muted-foreground">Поддерживаются JPG, PNG до 10MB</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-header-2">Цена</CardTitle>
                <CardDescription className="text-caption">Установите цену товара</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="price" className="text-main">
                    Цена продажи (лей) *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0"
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                    required
                    className="text-main"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="originalPrice" className="text-main">
                    Первоначальная цена (лей)
                  </Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    placeholder="0"
                    value={formData.originalPrice}
                    onChange={(e) => handleInputChange("originalPrice", e.target.value)}
                    className="text-main"
                  />
                  <p className="text-caption text-muted-foreground">Для отображения скидки</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-header-2">Наличие</CardTitle>
                <CardDescription className="text-caption">Управление запасами</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-main">В наличии</Label>
                    <p className="text-caption text-muted-foreground">Товар доступен для покупки</p>
                  </div>
                  <Switch
                    checked={formData.inStock}
                    onCheckedChange={(checked) => handleInputChange("inStock", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-header-2">Действия</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  type="submit"
                  className="w-full bg-brand-lime text-brand-night hover:bg-brand-lime-dark"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Создание...
                    </>
                  ) : (
                    "Создать товар"
                  )}
                </Button>
                <Button type="button" variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/merchant/products">Отмена</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Help */}
        <Alert>
          <AlertDescription className="text-caption">
            <strong>Совет:</strong> Добавьте качественные фотографии и подробное описание, чтобы увеличить продажи.
            Используйте ключевые слова в названии для лучшего поиска.
          </AlertDescription>
        </Alert>
      </form>
    </div>
  )
}

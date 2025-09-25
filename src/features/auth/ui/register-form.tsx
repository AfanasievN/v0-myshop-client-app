"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/shared/ui/shadcn/button"
import { Input } from "@/shared/ui/shadcn/input"
import { Label } from "@/shared/ui/shadcn/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Alert, AlertDescription } from "@/shared/ui/shadcn/alert"
import { RadioGroup, RadioGroupItem } from "@/shared/ui/shadcn/radio-group"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { useAuth } from "@/shared/hooks/useAuth"
import Link from "next/link"

interface RegisterFormProps {
  onSuccess?: () => void
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [role, setRole] = useState<"customer" | "merchant">("customer")
  const [showPassword, setShowPassword] = useState(false)

  const { register, isLoading, error, clearError, isAuthenticated } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()

    await register({ email, password, name, role })
  }

  useEffect(() => {
    if (isAuthenticated) {
      onSuccess?.()
    }
  }, [isAuthenticated, onSuccess])

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-header-2 text-center">Регистрация в MyShop</CardTitle>
        <CardDescription className="text-caption text-center">Создайте аккаунт для покупок или продаж</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription className="text-caption">{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="name" className="text-main">
              Имя
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="text-main"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-main">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="text-main"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-main">
              Пароль
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Создайте пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="text-main pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-main">Тип аккаунта</Label>
            <RadioGroup value={role} onValueChange={(value: "customer" | "merchant") => setRole(value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="customer" id="customer" />
                <Label htmlFor="customer" className="text-main">
                  Покупатель
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="merchant" id="merchant" />
                <Label htmlFor="merchant" className="text-main">
                  Продавец
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Button
            type="submit"
            className="w-full bg-brand-orange text-basic-white hover:bg-brand-orange/90 text-button"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Регистрация...
              </>
            ) : (
              "Зарегистрироваться"
            )}
          </Button>

          <div className="text-center">
            <p className="text-caption text-muted-foreground">
              Уже есть аккаунт?{" "}
              <Link href="/sign-in" className="text-brand-lime hover:text-brand-lime/80 font-medium">
                Войти
              </Link>
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/shared/ui/shadcn/button"
import { Input } from "@/shared/ui/shadcn/input"
import { Label } from "@/shared/ui/shadcn/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Alert, AlertDescription } from "@/shared/ui/shadcn/alert"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { useAuth } from "@/shared/hooks/useAuth"
import Link from "next/link"

interface LoginFormProps {
  onSuccess?: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const { login, isLoading, error, clearError, isAuthenticated } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()

    await login({ email, password })
  }

  useEffect(() => {
    if (isAuthenticated) {
      onSuccess?.()
    }
  }, [isAuthenticated, onSuccess])

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-header-2 text-center">Вход в MyShop</CardTitle>
        <CardDescription className="text-caption text-center">Введите ваши данные для входа в аккаунт</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription className="text-caption">{error}</AlertDescription>
            </Alert>
          )}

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
                placeholder="Введите пароль"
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

          <Button
            type="submit"
            className="w-full bg-brand-lime text-brand-night hover:bg-brand-lime-dark text-button"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Вход...
              </>
            ) : (
              "Войти"
            )}
          </Button>

          <div className="text-center space-y-2">
            <p className="text-caption text-muted-foreground">
              Нет аккаунта?{" "}
              <Link href="/sign-up" className="text-brand-orange hover:text-brand-orange/80 font-medium">
                Зарегистрироваться
              </Link>
            </p>
            <p className="text-caption text-muted-foreground">
              Демо: admin@myshop.md / admin или любой email / password
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

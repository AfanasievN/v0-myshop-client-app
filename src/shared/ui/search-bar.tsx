import { type ComponentProps } from "react"

import { Search } from "lucide-react"

import { cn } from "@/shared/lib/utils"
import { Input } from "@/shared/ui/shadcn/input"
import { Button } from "@/shared/ui/shadcn/button"

interface SearchBarProps {
  placeholder?: string
  hideButton?: boolean
  buttonLabel?: string
  className?: string
  inputClassName?: string
  buttonClassName?: string
  inputProps?: ComponentProps<typeof Input>
  onSearch?: (value: string) => void
}

export function SearchBar({
  placeholder = "Поиск товаров...",
  hideButton = false,
  buttonLabel = "Найти",
  className,
  inputClassName,
  buttonClassName,
  inputProps,
  onSearch,
}: SearchBarProps) {
  const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    if (!onSearch) {
      return
    }

    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const value = String(formData.get("search") ?? "")
    onSearch(value)
  }

  return (
    <form
      className={cn("flex-1", className)}
      onSubmit={handleSubmit}
    >
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
        <Input
          name="search"
          type="search"
          placeholder={placeholder}
          className={cn(
            "h-12 w-full rounded-full border border-border bg-input pl-10 pr-4 text-main placeholder:text-muted-foreground focus:border-brand-lime focus-visible:ring-0",
            inputClassName,
          )}
          {...inputProps}
        />
        {!hideButton && (
          <Button
            type="submit"
            size="sm"
            className={cn(
              "absolute right-1 top-1/2 h-10 -translate-y-1/2 transform rounded-full bg-brand-orange px-6 text-button text-basic-white hover:bg-brand-orange/90",
              buttonClassName,
            )}
          >
            {buttonLabel}
          </Button>
        )}
      </div>
    </form>
  )
}

import { Search } from "lucide-react"
import { Input } from "@/shared/ui/shadcn/input"
import { Button } from "@/shared/ui/shadcn/button"

export function SearchBar() {
  return (
    <div className="flex-1 max-w-2xl mx-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="search"
          placeholder="Поиск товаров..."
          className="pl-10 pr-4 py-2 w-full bg-input border-border text-main placeholder:text-muted-foreground focus:border-brand-lime"
        />
        <Button
          size="sm"
          className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-brand-orange text-basic-white hover:bg-brand-orange/90 text-button"
        >
          Найти
        </Button>
      </div>
    </div>
  )
}

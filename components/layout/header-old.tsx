"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Menu, 
  X, 
  User, 
  ShoppingCart, 
  Search,
  ChevronDown,
  Bookmark
} from "lucide-react"
import { siteConfig } from "@/lib/config"
import { useCart } from "@/lib/cart-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { getItemCount } = useCart()

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("keydown", handleEscapeKey)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.removeEventListener("keydown", handleEscapeKey)
      document.body.style.overflow = "unset"
    }
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">PB</span>
          </div>
          <span className="font-bold text-lg hidden sm:block">PromptHelp.AI</span>
        </Link>

        {/* Categories Dropdown - Desktop */}
        <div className="hidden lg:flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1 px-3">
                <Menu className="h-4 w-4" />
                Categories
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem asChild>
                <Link href="/browse?category=prompts">Prompts</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/browse?category=workflows">Workflows</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/browse?category=agents">AI Agents</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Search Bar - Desktop & Tablet */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search prompts..."
              className="pl-10 pr-4 h-10 bg-muted/50 border-muted focus:bg-background"
            />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          <Button variant="ghost" size="sm" className="px-3">
            Hire
          </Button>
          <Button variant="ghost" size="sm" className="px-3">
            <Link href="/dashboard">Create</Link>
          </Button>
          <Button variant="ghost" size="sm" className="px-3">
            <Link href="/dashboard">Sell</Link>
          </Button>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Bookmarks - Desktop */}
          <Button variant="ghost" size="sm" className="hidden lg:flex p-2">
            <Bookmark className="h-4 w-4" />
          </Button>

          {/* Cart */}
          <Link href="/cart">
            <Button variant="ghost" size="sm" className="relative px-3">
              <ShoppingCart className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Cart</span>
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </Button>
          </Link>

          {/* Login */}
          <Button size="sm" className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700">
            <User className="h-4 w-4 mr-2 lg:mr-1" />
            <span className="hidden xs:inline">Login</span>
          </Button>

          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden p-2 h-10 w-10" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
              Beta
            </Badge>
          </Link>

          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            {siteConfig.navigation.main.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full px-2 py-1"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:flex text-sm px-3"
          >
            <User className="h-4 w-4 mr-2" />
            Sign In
          </Button>
          <Link href="/cart">
            <Button size="sm" className="text-sm px-3 py-2">
              <ShoppingCart className="h-4 w-4 mr-1 sm:mr-2" />
              <span className="hidden xs:inline">Cart </span>({getItemCount()})
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden p-2 h-10 w-10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <>
          {/* Backdrop overlay */}
          <div
            className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Mobile menu */}
          <div className="md:hidden relative z-50 border-t bg-background/98 backdrop-blur-sm animate-in slide-in-from-top-2 duration-200">
            <nav className="container px-4 sm:px-6 py-6 flex flex-col gap-1">
              {siteConfig.navigation.main.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-base font-medium text-muted-foreground hover:text-foreground focus:text-foreground transition-colors py-3 px-4 rounded-lg hover:bg-muted/50 focus:bg-muted/50 active:bg-muted/70 -mx-2 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="border-t my-2 -mx-2"></div>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start text-base font-medium py-3 px-4 h-auto -mx-2 rounded-lg focus:ring-2 focus:ring-primary/20"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="h-5 w-5 mr-3" />
                Sign In
              </Button>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}

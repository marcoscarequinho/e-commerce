"use client";

import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Heart, Menu, ShoppingBag, User, Zap } from "lucide-react";
import { categories } from "@/lib/data";
import { useCartCount, useStore } from "@/lib/store";
import { useMounted } from "@/hooks/use-mounted";
import { SearchBar } from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

function CountBadge({ count }: { count: number }) {
  const mounted = useMounted();
  if (!mounted || count === 0) return null;
  return (
    <span className="absolute -right-1.5 -top-1.5 flex size-4.5 min-w-4.5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-brand-foreground">
      {count > 9 ? "9+" : count}
    </span>
  );
}

export function SiteHeader() {
  const cartCount = useCartCount();
  const wishlist = useStore((state) => state.wishlist);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-md supports-backdrop-filter:bg-background/70">
      <div className="border-b border-white/5 bg-surface-2/60 py-1.5 text-center text-xs text-muted-foreground">
        Frete grátis em compras acima de R$ 299 &middot; Em até 12x sem juros
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Sheet>
          <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" />}>
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] border-white/10 bg-background sm:w-[340px]">
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-4 flex flex-col gap-1 px-2">
              {categories.map((category) => (
                <MobileNavLink key={category.slug} href={`/produtos?categoria=${category.slug}`} icon={category.icon}>
                  {category.name}
                </MobileNavLink>
              ))}
              <Separator className="my-2" />
              <MobileNavLink href="/ofertas" icon="Percent">Ofertas / Promoções</MobileNavLink>
              <MobileNavLink href="/lancamentos" icon="Sparkles">Lançamentos</MobileNavLink>
              <Separator className="my-2" />
              <MobileNavLink href="/conta" icon="User">Minha conta</MobileNavLink>
              <MobileNavLink href="/favoritos" icon="Heart">Favoritos</MobileNavLink>
            </nav>
          </SheetContent>
        </Sheet>

        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        <SearchBar className="hidden flex-1 sm:block" />

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative hidden sm:inline-flex"
            render={<Link href="/favoritos" aria-label="Favoritos" />}
          >
            <Heart className="size-5" />
            <CountBadge count={wishlist.length} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            render={<Link href="/conta" aria-label="Minha conta" />}
          >
            <User className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            render={<Link href="/carrinho" aria-label="Carrinho" />}
          >
            <ShoppingBag className="size-5" />
            <CountBadge count={cartCount} />
          </Button>
        </div>
      </div>
      <div className="px-4 pb-3 sm:hidden">
        <SearchBar />
      </div>

      <nav className="hidden border-t border-white/5 lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-2.5 text-sm scrollbar-none sm:px-6 lg:px-8">
          {categories.map((category) => (
            <CategoryNavLink key={category.slug} slug={category.slug} icon={category.icon}>
              {category.name}
            </CategoryNavLink>
          ))}
          <Link href="/ofertas" className="flex shrink-0 items-center gap-1.5 font-medium text-neon hover:opacity-80">
            <Zap className="size-4" /> Ofertas
          </Link>
          <Link href="/lancamentos" className="shrink-0 font-medium text-muted-foreground hover:text-foreground">
            Lançamentos
          </Link>
        </div>
      </nav>
    </header>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-1.5 text-xl font-bold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground">
        <Zap className="size-5" fill="currentColor" />
      </span>
      Voltix
    </span>
  );
}

function CategoryNavLink({ slug, icon, children }: { slug: string; icon: string; children: React.ReactNode }) {
  const Icon = (Icons[icon as keyof typeof Icons] as LucideIcon) ?? Icons.Package;
  return (
    <Link
      href={`/produtos?categoria=${slug}`}
      className="flex shrink-0 items-center gap-1.5 text-muted-foreground transition hover:text-foreground"
    >
      <Icon className="size-4" />
      {children}
    </Link>
  );
}

function MobileNavLink({ href, icon, children }: { href: string; icon: string; children: React.ReactNode }) {
  const Icon = (Icons[icon as keyof typeof Icons] as LucideIcon) ?? Icons.Package;
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/90",
        "hover:bg-white/5"
      )}
    >
      <Icon className="size-4.5 text-brand" />
      {children}
    </Link>
  );
}

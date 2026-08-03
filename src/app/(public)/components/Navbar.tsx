"use client";

import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavbarProps = object;

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Feature" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative bg-white">
      <div className="flex h-[77px] items-center justify-center">
        <WidthContainer>
          <nav className="flex items-center justify-between">
            <Link href="/">
              <p className="text-xl font-outfit font-bold">logo</p>
            </Link>

            <div className="hidden items-center gap-5 lg:flex">
              {NAV_LINKS.map((link) => (
                <NavItem key={link.href} href={link.href} label={link.label} />
              ))}
            </div>

            <div className="hidden items-center gap-5 lg:flex">
              <Button
                render={<Link href="/login" />}
                nativeButton={false}
                variant={"outline"}
                className="rounded-[18px]"
              >
                Login
              </Button>
              <Button
                render={<Link href="/signup" />}
                nativeButton={false}
                variant={"secondary"}
                className="rounded-[18px]"
              >
                Start Now
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="relative flex size-9 items-center justify-center text-primary-navy-dark transition-colors lg:hidden"
            >
              <Menu
                size={22}
                className={cn(
                  "absolute transition-all duration-300 ease-out",
                  menuOpen ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100",
                )}
              />
              <X
                size={22}
                className={cn(
                  "absolute transition-all duration-300 ease-out",
                  menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0",
                )}
              />
            </button>
          </nav>
        </WidthContainer>
      </div>

      {menuOpen && (
        <div className="animate-in fade-in slide-in-from-top-2 absolute inset-x-0 top-[77px] z-40 border-t border-border bg-white shadow-[0px_10px_30px_0px_rgba(16,42,67,0.08)] duration-200 ease-out lg:hidden">
          <WidthContainer className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link, index) => (
              <NavItem
                key={link.href}
                href={link.href}
                label={link.label}
                LinkCls="w-full transition-colors duration-200"
                onNavigate={closeMenu}
                className="animate-in fade-in slide-in-from-top-1 fill-mode-both"
                style={{ animationDelay: `${index * 40}ms`, animationDuration: "250ms" }}
              />
            ))}

            <div className="mt-3 flex flex-col gap-3 border-t border-border pt-4">
              <Button
                render={<Link href="/login" onClick={closeMenu} />}
                nativeButton={false}
                variant={"outline"}
                className="w-full rounded-[18px]"
              >
                Login
              </Button>
              <Button
                render={<Link href="/signup" onClick={closeMenu} />}
                nativeButton={false}
                variant={"secondary"}
                className="w-full rounded-[18px]"
              >
                Start Now
              </Button>
            </div>
          </WidthContainer>
        </div>
      )}
    </div>
  );
}

function NavItem({
  href,
  label,
  LinkCls,
  onNavigate,
  className,
  style,
}: {
  href: string;
  label: string;
  LinkCls?: string;
  onNavigate?: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className={className} style={style}>
      <Link
        href={href}
        onClick={onNavigate}
        className={cn(
          "block text-[15px] font-semibold font-manrope text-[#5A6B80] py-[9px] px-[14px] rounded-6xl hover:bg-[linear-gradient(180deg,_rgba(244,244,246,0.3)_0%,_rgba(143,143,144,0.1)_100%)]",
          isActive &&
            "bg-[linear-gradient(180deg,_rgba(244,244,246,0.3)_0%,_rgba(143,143,144,0.1)_100%)] text-primary-navy-dark",
          LinkCls,
        )}
      >
        {label}
      </Link>
    </div>
  );
}

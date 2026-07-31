import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

type NavbarProps = object;

export default function Navbar({}: NavbarProps) {
  return (
    <div className="bg-white h-[77px] flex items-center justify-center">
      <WidthContainer>
        <nav className="flex items-center justify-between">
          <div>
            <p className="text-xl font-outfit font-bold">logo</p>
          </div>
          <div className="flex items-center gap-5">
            <NavItem href="/" label="Home" />
            <NavItem href="/feature" label="Feature" />
            <NavItem href="/about" label="About" />
            <NavItem href="/pricing" label="Pricing" />
            <NavItem href="/contact" label="Contact" />
          </div>
          <div className="flex items-center gap-5">
            <Button variant={"outline"} className="rounded-[18px]">
              Login
            </Button>
            <Button variant={"secondary"} className="rounded-[18px]">
              Sign Up
            </Button>
          </div>
        </nav>
      </WidthContainer>
    </div>
  );
}

function NavItem({
  href,
  label,
  LinkCls,
}: {
  href: string;
  label: string;
  LinkCls?: string;
}) {
  return (
    <div>
      <Link
        href={href}
        className={cn(
          "text-[15px] font-semibold font-manrope text-[#5A6B80] py-[9px] px-[14px] rounded-6xl hover:bg-[linear-gradient(180deg,_rgba(244,244,246,0.3)_0%,_rgba(143,143,144,0.1)_100%)]",
          LinkCls,
        )}
      >
        {label}
      </Link>
    </div>
  );
}

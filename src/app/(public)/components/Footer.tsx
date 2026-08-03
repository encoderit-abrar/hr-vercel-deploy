import FacebookIcon from "@/components/icons/FacebookIcon";
import LinkdInIcon from "@/components/icons/LinkdInIcon";
import TwitterIcon from "@/components/icons/TwitterIcon";
import IconBox from "@/components/shared/IconBox";
import WidthContainer from "@/components/shared/WidthContainer";
import Link from "next/link";

type FooterProps = object;

export default function Footer({}: FooterProps) {
  return (
    <div className="bg-primary-navy-dark pt-16 pb-[30px] w-full">
      <WidthContainer>
        <footer className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[40%_1fr_1fr_1fr]">
          <div className="space-y-[17px] sm:col-span-2 lg:col-span-1">
            <div className="text-white font-outfit font-medium">
              {" "}
              logo MediFlow
            </div>
            <p className="text-sm font-manrope text-white/70  ">
              Care management software that helps teams spend less time on
              paperwork and more time on people.
            </p>
            <div className="flex gap-3">
              <IconBox bgColor="bg-[#FFFFFF14]">
                <TwitterIcon color="#fff" />
              </IconBox>
              <IconBox bgColor="bg-[#FFFFFF14]">
                <LinkdInIcon color="#fff" />
              </IconBox>
              <IconBox bgColor="bg-[#FFFFFF14]">
                <FacebookIcon color="#fff" />
              </IconBox>
            </div>
          </div>
          <div>
            <p className="text-white font-outfit font-semibold text-[15px]">
              Product
            </p>
            <ul className="space-y-3 mt-4">
              <li>
                <Link
                  href={"/feature"}
                  className="text-white/70 font-medium text-sm"
                >
                  Feature
                </Link>
              </li>
              <li>
                <Link
                  href={"/pricing"}
                  className="text-white/70 font-medium text-sm"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href={"/login"}
                  className="text-white/70 font-medium text-sm"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-white font-outfit font-semibold text-[15px]">
              Company
            </p>
            <ul className="space-y-3 mt-4">
              <li>
                <Link
                  href={"/about"}
                  className="text-white/70 font-medium text-sm"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href={"/contact"}
                  className="text-white/70 font-medium text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-white font-outfit font-semibold text-[15px]">
              Get in touch
            </p>
            <ul className="space-y-3 mt-4">
              <li>
                <p className="text-white/70 font-medium text-sm">
                  hello@mediflowcare.com
                </p>
              </li>
              <li>
                <p className="text-white/70 font-medium text-sm">
                  +1 (800) 555-0142
                </p>
              </li>
              <li>
                <p className="text-white/70 font-medium text-sm">
                  120 Wellness Ave, Suite 300 Boston, MA 02110
                </p>
              </li>
            </ul>
          </div>
        </footer>
        <div className="pt-[25px] border-t border-t-white/10 mt-11 flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-0">
          <p className="text-white/70 font-medium text-[13px] text-center sm:text-left">
            © 2026 MediFlow Care, Inc. All rights reserved.
          </p>
          <div className="flex gap-8 sm:gap-14">
            <Link href={"#"} className="text-white/70 font-medium text-[13px]">
              Privacy Policy
            </Link>
            <Link href={"#"} className="text-white/70 font-medium text-[13px]">
              Terms of Service
            </Link>
          </div>
        </div>
      </WidthContainer>
    </div>
  );
}

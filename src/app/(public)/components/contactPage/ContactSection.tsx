import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import FormField from "../form/FormField";
import TextareaField from "../form/TextareaField";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@mediflowcare.com",
    valueClassName: "text-secondary",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (800) 555-0142",
    valueClassName: "text-secondary",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "120 Wellness Ave, Suite 300, Boston, MA 02110",
    valueClassName: "text-muted-foreground",
  },
];

export default function ContactSection() {
  return (
    <section className="py-14 lg:py-20">
      <WidthContainer className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Info */}
        <div className="flex flex-col gap-2.5">
          <h2 className="font-outfit text-[28px] leading-[32.2px] font-semibold tracking-[-0.02em] text-primary-navy-dark">
            Get in touch
          </h2>
          <p className="font-manrope text-[16px] leading-[25.6px] text-muted-foreground">
            Reach us however suits you best. We&apos;re here Monday to
            Friday, 8am–7pm ET.
          </p>

          <div className="flex flex-col pt-2.5">
            {contactInfo.map((item, index) => (
              <div
                key={item.label}
                className={`group flex items-center gap-4 py-[18px] ${
                  index !== contactInfo.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="flex size-[46px] shrink-0 items-center justify-center rounded-xl bg-[#E7F4F4] text-secondary transition-transform duration-200 group-hover:scale-105">
                  <item.icon size={20} />
                </span>
                <div className="flex flex-col">
                  <span className="font-manrope text-[16px] font-bold text-primary-navy-dark">
                    {item.label}
                  </span>
                  <span className={`font-manrope text-[16px] ${item.valueClassName}`}>
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 flex h-[220px] items-center justify-center rounded-2xl bg-[#F7F9FB] text-muted-foreground sm:h-[280px] lg:h-[353px]">
            <div className="flex flex-col items-center gap-2">
              <MapPin size={28} />
              <span className="font-manrope text-[13px]">Map</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-1.5 rounded-2xl border border-border bg-white p-6 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] sm:p-9">
          <h2 className="font-outfit text-[24px] leading-[27.6px] font-semibold tracking-[-0.02em] text-primary-navy-dark">
            Send us a message
          </h2>
          <p className="font-manrope text-[14.5px] text-muted-foreground">
            Fill in the form and we&apos;ll be right back with you.
          </p>

          <form className="flex flex-col gap-4 pt-4">
            <FormField label="Full name" placeholder="Jane Doe" required />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                label="Email"
                type="email"
                placeholder="jane@care.org"
                required
              />
              <FormField label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
            </div>

            <TextareaField
              label="Message"
              placeholder="Tell us a little about your service and how we can help…"
              required
            />

            <Button
              type="submit"
              variant="secondary"
              className="mt-2 h-[50px] w-full gap-2"
            >
              Send Message <ArrowRight size={18} />
            </Button>
          </form>
        </div>
      </WidthContainer>
    </section>
  );
}

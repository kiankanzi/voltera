import type { ComponentType, SVGProps } from "react";

import { Facebook, Instagram, XLogo, YouTube } from "@/components/icons";
import { InView } from "@/components/in-view";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { footer, type SiteLink } from "@/content/site";
import { cn } from "@/lib/utils";

const socialIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  facebook: Facebook,
  instagram: Instagram,
  x: XLogo,
  youtube: YouTube,
};

export function SiteFooter() {
  return (
    <footer data-surface="dark" className="bg-black text-white">
      <InView className="shell">
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {footer.groups.map((group, index) => (
            <FooterColumn key={group.title} index={index}>
              <h2 className="text-xl leading-8 font-medium tracking-tight md:text-2xl">
                {group.title}
              </h2>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink {...link} />
                  </li>
                ))}
              </ul>
            </FooterColumn>
          ))}

          <FooterColumn
            index={3}
            id="stay-connected"
            className="max-lg:order-first max-lg:col-span-full md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-5"
          >
            <h2 className="max-w-[17.5rem] text-[1.75rem] md:max-lg:row-span-2 leading-[1.1875] font-medium tracking-tight md:text-[2rem]">
              {footer.newsletter.title}
            </h2>
            <div className="mt-7.5 max-w-md md:max-lg:mt-0">
              <NewsletterForm />
            </div>
            <ul className="mt-6 flex gap-2">
              {footer.socials.map((social) => (
                <SocialIcon key={social.id} {...social} />
              ))}
            </ul>
          </FooterColumn>
        </div>

        <div className="relative mt-14 pt-12.5 pb-6.75 lg:mt-26.75">
          <Line index={4} />
          <div className="mask-b-from-20% mask-b-to-100%">
            <Logo className="w-full text-[#191919]" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-8 gap-y-2 text-sm md:mt-4 md:grid-cols-[1fr_auto_1fr] leading-5 font-light tracking-tight text-white/85">
            <p>{footer.location}</p>
            <p className="max-md:order-last max-md:col-span-2">
              {footer.copyright}
            </p>
            <a
              href={`tel:${footer.phone.replace(/[^+\d]/g, "")}`}
              className="-my-1 justify-self-end rounded-sm py-1 underline-offset-4 hover:underline"
            >
              {footer.phone}
            </a>
          </div>
        </div>
      </InView>
    </footer>
  );
}

function Line({ index }: { index: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ "--i": index } as React.CSSProperties}
      className="draw-x absolute inset-x-0 top-0 h-px bg-white/16"
    />
  );
}

function FooterColumn({
  index,
  id,
  className,
  children,
}: {
  index: number;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className={cn("relative pt-8 lg:pt-15.5", className)}>
      <Line index={index} />
      {children}
    </div>
  );
}

function FooterLink({ label, href }: SiteLink) {
  const style =
    "inline-block py-2 text-base leading-6.5 font-light tracking-tight text-white/85 md:text-lg md:leading-6.5";

  if (!href) return <span className={style}>{label}</span>;

  return (
    <a
      href={href}
      className={cn(
        style,
        "decoration-1 underline-offset-4 transition-colors hover:text-white hover:underline",
      )}
    >
      {label}
    </a>
  );
}

function SocialIcon({ id, label, href }: SiteLink & { id: string }) {
  const Icon = socialIcons[id];
  const style = "glass grid size-12 place-items-center rounded-full";

  return (
    <li>
      {href ? (
        <a
          href={href}
          aria-label={label}
          className={cn(style, "transition-colors hover:border-white/30")}
        >
          <Icon className="size-4.75" />
        </a>
      ) : (
        <span role="img" aria-label={label} className={style}>
          <Icon className="size-4.75" />
        </span>
      )}
    </li>
  );
}

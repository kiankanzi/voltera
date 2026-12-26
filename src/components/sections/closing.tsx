import photo from "@/assets/photos/cta.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { Photo } from "@/components/photo";
import { PillLink } from "@/components/pill-link";
import { Scene } from "@/components/scene";
import type { Content } from "@/content/types";

export function Closing({ content }: { content: Content }) {
  const { closing } = content;

  return (
    <Scene
      data-surface="dark"
      className="opens relative isolate overflow-clip bg-black text-white"
    >
      <div className="closing-photo">
        <Photo
          src={photo}
          alt={closing.photoAlt}
          fill
          sizes="(width < 48rem) 760px, 116vw"
          className="object-cover object-[24%_50%] md:object-[30%_60%] lg:object-[50%_62%]"
        />
      </div>
      <div aria-hidden="true" className="closing-shade" />

      <div className="shell flex min-h-svh flex-col justify-end pt-60 pb-14 md:min-h-[max(100svh,46rem)] lg:pb-20">
        <Eyebrow>{closing.eyebrow}</Eyebrow>
        <h2 className="mt-3 text-[clamp(2.875rem,1rem+7.2vw,8rem)] leading-[0.94] font-[450] tracking-[-0.045em] text-balance fa:text-[clamp(2.5rem,0.9rem+6vw,6.75rem)] fa:leading-[1.25]">
          {closing.title[0]} <br className="max-md:hidden" />
          {closing.title[1]}
        </h2>
        <div className="mt-7 flex flex-col gap-x-10 gap-y-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="type-lead max-w-[34rem] text-white/90">
            {closing.text}
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <PillLink href={closing.primary.href} size="lg">
              {closing.primary.label}
            </PillLink>
            <PillLink href={closing.secondary.href} size="lg" tone="glass">
              {closing.secondary.label}
            </PillLink>
          </div>
        </div>
      </div>
    </Scene>
  );
}

import photo from "@/assets/photos/about.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { Photo } from "@/components/photo";
import { PillLink } from "@/components/pill-link";
import { Scene } from "@/components/scene";
import type { Content } from "@/content/types";

export function About({ content }: { content: Content }) {
  const { about } = content;
  const words = about.text.split(" ");

  return (
    <section id="about" className="sheet full-screen">
      <div className="shell pt-24 pb-24 lg:pt-44 lg:pb-40">
        <div className="grid gap-x-5 gap-y-4 lg:grid-cols-12">
          <Eyebrow className="lg:col-span-3 lg:pt-4">{about.eyebrow}</Eyebrow>
          <h2 className="type-section lg:col-span-9">
            {about.title[0]} <br className="max-sm:hidden" />
            {about.title[1]}
          </h2>

          <Scene
            as="div"
            className="mt-8 lg:col-span-8 lg:col-start-4 lg:mt-14"
          >
            <p
              className="type-statement"
              style={{ "--words": words.length } as React.CSSProperties}
            >
              {words.map((word, index) => (
                <span
                  key={index}
                  className="reading-word"
                  style={{ "--i": index } as React.CSSProperties}
                >
                  {word}{" "}
                </span>
              ))}
            </p>
            <PillLink
              href={about.action.href}
              tone="black"
              className="mt-8 lg:mt-12"
            >
              {about.action.label}
            </PillLink>
          </Scene>
        </div>

        <Scene
          as="div"
          className="mt-20 grid gap-x-5 gap-y-14 md:grid-cols-12 lg:mt-40"
        >
          <figure className="about-photo self-start md:sticky md:top-28 md:col-span-5">
            <div className="aspect-4/3 overflow-clip rounded-3xl md:aspect-auto md:h-[min(40rem,100svh-13rem)]">
              <Photo
                src={photo}
                alt={about.photoAlt}
                sizes="(width < 48rem) 100vw, (width < 64rem) 80vw, 44vw"
                className="size-full object-cover"
              />
            </div>
            <figcaption className="type-body mt-4 text-black/70">
              {about.caption}
            </figcaption>
          </figure>

          <div className="points md:col-span-6 md:col-start-7 lg:py-[12svh]">
            <span aria-hidden="true" className="points-line" />
            <span aria-hidden="true" className="points-line points-current" />
            <ul className="space-y-14 lg:space-y-[14svh]">
              {about.points.map((point) => (
                <Scene as="li" key={point.title} className="point">
                  <h3 className="text-[1.625rem] leading-[1.15] font-medium tracking-[-0.03em] text-balance lg:text-[2.5rem] fa:text-[1.5rem] fa:leading-[1.45] fa:lg:text-[2.125rem]">
                    {point.title}
                  </h3>
                  <p className="mt-3 max-w-[28rem] text-lg leading-7 font-light tracking-tight lg:mt-4 lg:text-xl lg:leading-7.5">
                    {point.text}
                  </p>
                </Scene>
              ))}
            </ul>
          </div>
        </Scene>
      </div>
    </section>
  );
}

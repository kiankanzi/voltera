import Image, { type StaticImageData } from "next/image";

import drivePhoto from "@/assets/photos/drive-away.jpg";
import findPhoto from "@/assets/photos/find-station.jpg";
import plugPhoto from "@/assets/photos/plug-in.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { how } from "@/content/site";

type Step = (typeof how.steps)[number];

export function HowItWorks() {
  const [find, plug, drive] = how.steps;

  return (
    <section id="how-it-works" className="shell pt-20 pb-20 lg:pt-30 lg:pb-30">
      <div className="text-center">
        <Eyebrow>{how.eyebrow}</Eyebrow>
        <h2 className="type-h2 mt-3 text-balance">{how.title}</h2>
      </div>

      <ol className="mt-10 grid items-center gap-5 lg:mt-15.5 lg:grid-cols-[371fr_538fr_371fr]">
        <OvalStep number={1} step={find} photo={findPhoto} />
        <li
          data-surface="dark"
          className="relative isolate flex aspect-square flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:max-lg:aspect-8/5 lg:aspect-538/548 xl:p-8"
        >
          <Image
            src={plugPhoto}
            alt={plug.photoAlt}
            fill
            placeholder="blur"
            sizes="(width < 64rem) 92vw, 538px"
            className="-z-10 object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-black/90 via-black/45 to-transparent"
          />
          <h3 className="type-title">{`02 - ${plug.title}`}</h3>
          <p className="type-body mt-3 max-w-[19rem] leading-[1.3125] text-white/85">
            {plug.text}
          </p>
        </li>
        <OvalStep number={3} step={drive} photo={drivePhoto} />
      </ol>
    </section>
  );
}

function OvalStep({
  number,
  step,
  photo,
}: {
  number: number;
  step: Step;
  photo: StaticImageData;
}) {
  return (
    <li className="grid gap-x-8 gap-y-7 rounded-3xl bg-mist p-6 lg:max-xl:p-5 sm:max-lg:grid-cols-[1fr_46%] sm:max-lg:grid-rows-[auto_1fr]">
      <h3 className="type-title lg:max-xl:text-[1.375rem]">
        {`0${number} - ${step.title}`}
      </h3>
      <Image
        src={photo}
        alt={step.photoAlt}
        placeholder="blur"
        sizes="(width < 40rem) 80vw, (width < 64rem) 42vw, 323px"
        className="aspect-323/232 w-full rounded-[50%] object-cover sm:max-lg:col-start-2 sm:max-lg:row-span-2 sm:max-lg:row-start-1"
      />
      <p className="type-body max-w-[18rem] leading-[1.3125] text-black/75 sm:max-lg:self-end lg:mt-1.5">
        {step.text}
      </p>
    </li>
  );
}

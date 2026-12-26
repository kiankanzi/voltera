import type { StaticImageData } from "next/image";

import drivePhoto from "@/assets/photos/drive-away.jpg";
import findPhoto from "@/assets/photos/find-station.jpg";
import plugPhoto from "@/assets/photos/plug-in.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { Photo } from "@/components/photo";
import { Scene } from "@/components/scene";
import {
  FindScreen,
  ChargeScreen,
  PayScreen,
} from "@/components/sections/app-screens";
import { StepButton } from "@/components/sections/step-button";
import { how } from "@/content/site";
import { cn } from "@/lib/utils";

/** Photo, app screen and the point of the scene where each step is complete. */
const views: {
  photo: StaticImageData;
  position: string;
  screen: React.ReactNode;
  at: number;
}[] = [
  {
    photo: findPhoto,
    position: "object-[33%_50%] lg:object-[62%_50%]",
    screen: <FindScreen />,
    at: 0.27,
  },
  {
    photo: plugPhoto,
    position: "object-[40%_40%] lg:object-[100%_50%]",
    screen: <ChargeScreen />,
    at: 0.62,
  },
  {
    photo: drivePhoto,
    position: "object-[25%_50%] lg:object-[4%_50%]",
    screen: <PayScreen />,
    at: 0.95,
  },
];

export function HowItWorks() {
  return (
    <Scene id="how-it-works" className="how sheet full-screen">
      <div data-stage className="stage bg-white">
        <div className="how-frame shell pt-24 pb-10 lg:pt-28 live:pt-22 live:pb-5 lg:live:pt-26 lg:live:pb-10">
          <div className="lg:live:col-span-5 lg:live:pr-6">
            <Eyebrow>{how.eyebrow}</Eyebrow>
            <h2 className="mt-2 text-[clamp(2rem,min(1.5rem+2.2vw,7.6svh),3.5rem)] leading-[1.04] font-medium tracking-[-0.034em] text-balance lg:mt-3">
              {how.title}
            </h2>
          </div>

          <ol className="how-steps">
            {how.steps.map((step, index) => {
              const view = views[index];
              return (
                <li
                  key={step.title}
                  className={cn("how-step", `how-step-${index + 1}`)}
                >
                  <div
                    className={cn(
                      "how-text flex gap-4 lg:gap-5",
                      index === 0 && "lg:live:self-end",
                    )}
                  >
                    <StepRing number={index + 1} />
                    <div className="how-title">
                      <h3 className="text-[1.5rem] leading-[1.15] font-medium tracking-[-0.03em] lg:text-[clamp(1.5rem,4.4svh,2.5rem)] lg:leading-[1.1]">
                        <StepButton at={view.at}>{step.title}</StepButton>
                      </h3>
                      <p className="type-body mt-1.5 max-w-[24rem] text-black/80 lg:mt-2 lg:text-lg lg:leading-6.5">
                        {step.text}
                      </p>
                    </div>
                  </div>

                  <div className="how-view">
                    <Photo
                      src={view.photo}
                      alt={step.photoAlt}
                      fill
                      sizes="(width < 30rem) 640px, (width < 64rem) 150vw, (width < 90rem) 75vw, 1080px"
                      className={cn("how-photo object-cover", view.position)}
                    />
                    <div className="phone overflow-clip" aria-hidden="true">
                      {view.screen}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Scene>
  );
}

/** The step's number, in a ring that closes as the step completes. */
function StepRing({ number }: { number: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative grid size-12 shrink-0 place-items-center text-lg font-medium tracking-tight tabular-nums lg:size-16 lg:text-xl"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx="32"
          cy="32"
          r="30"
          strokeWidth="3"
          className="stroke-black/10"
        />
        <circle
          cx="32"
          cy="32"
          r="30"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="1"
          className="how-ring stroke-volt"
        />
      </svg>
      {number}
    </span>
  );
}

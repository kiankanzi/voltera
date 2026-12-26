import { Eyebrow } from "@/components/eyebrow";
import { Scene } from "@/components/scene";
import { StationFinder } from "@/components/sections/station-finder";
import { network } from "@/content/site";

export function Network() {
  return (
    <Scene
      as="div"
      id="network"
      covered
      className="network under-sheet full-screen"
    >
      <section
        data-surface="dark"
        aria-labelledby="network-title"
        className="network-view opens isolate overflow-clip bg-night text-white"
      >
        <StationFinder>
          <Eyebrow>{network.eyebrow}</Eyebrow>
          <h2
            id="network-title"
            className="mt-3 text-[clamp(2.5rem,1.3rem+5vw,4.75rem)] leading-[0.98] font-[450] tracking-[-0.038em] whitespace-nowrap lg:text-[clamp(3.25rem,4.9vw,4.625rem)]"
          >
            {network.title[0]}
            <br />
            {network.title[1]}
          </h2>
        </StationFinder>
      </section>
    </Scene>
  );
}

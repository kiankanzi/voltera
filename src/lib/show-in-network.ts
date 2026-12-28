import { showList } from "@/lib/list-scroll";
import { startFrom, travel } from "@/lib/travel";

/**
 * Hands a search to the network section and goes there. The section has its own
 * search, so this writes into its field as a visitor would. `pick` opens the
 * first station that it finds, `filter` is the name of a filter to press.
 */
export function showInNetwork(
  query: string,
  { pick = false, filter: wanted }: { pick?: boolean; filter?: string },
) {
  const network = document.getElementById("network")!;
  const field = network.querySelector<HTMLInputElement>(
    'input[type="search"]',
  )!;

  travel(network, async () => {
    history.pushState(null, "", "#network");
    network.scrollIntoView({ behavior: "instant" });
    // The map leaves the area that was open, as after any link to the section.
    if (!pick) window.dispatchEvent(new HashChangeEvent("hashchange"));

    // A filter from before would hide what is asked for now.
    field
      .form!.querySelectorAll<HTMLButtonElement>('button[aria-pressed="true"]')
      .forEach((filter) => filter.click());
    if (wanted) {
      [...field.form!.querySelectorAll<HTMLButtonElement>("[aria-pressed]")]
        .find(({ textContent }) => textContent === wanted)
        ?.click();
    }

    const write = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!;
    write.call(field, query);
    field.dispatchEvent(new Event("input", { bubbles: true }));

    // The section has its new list once React is done.
    await Promise.resolve();
    // On a phone they are below the map, which stays on top of the page.
    if (pick) field.form!.requestSubmit();
    else {
      showList(
        network.querySelector<HTMLElement>("[data-list]")!,
        network.querySelector<HTMLElement>("[role='status']")!,
      );
    }

    // A click outside of the field keeps the keyboard of a phone closed.
    if (window.matchMedia("(hover: hover)").matches) {
      field.focus({ preventScroll: true });
      return;
    }
    const picked = network.querySelector<HTMLElement>(
      "[data-station] button[aria-expanded='true']",
    );
    if (picked) picked.focus({ preventScroll: true });
    else startFrom(network);
  });
}

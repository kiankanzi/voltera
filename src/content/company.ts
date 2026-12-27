import type { InBothLanguages } from "@/content/stations/types";
import type { SocialId } from "@/content/types";

/**
 * Voltera's own details. What is `null` or empty is not shown anywhere: the
 * page has no sample details and no links that lead nowhere.
 */
export const company: {
  email: string | null;
  address: InBothLanguages | null;
  socials: { id: SocialId; name: InBothLanguages; href: string }[];
  /** Where the form for news of new stations sends a mobile number. */
  updates: string | null;
} = {
  email: null,
  address: null,
  socials: [],
  updates: null,
};

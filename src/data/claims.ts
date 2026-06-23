export type Claim = {
  slug: string;
  name: string;
  short: string;
  body: string;
  icon: string; // svg path data, viewBox 0 0 24 24
  // typical share of insurer offer that is left on the table, drives the Settlement Gap tool
  upliftLow: number;
  upliftHigh: number;
  featured?: boolean;
};

export const claims: Claim[] = [
  {
    slug: "hurricane",
    name: "Hurricane Damage",
    short: "Wind, storm surge and total loss in the aftermath of a named storm.",
    body: "Florida takes the brunt of hurricane season. We document wind, water and structural damage in full and make sure your insurer pays for the storm's true impact, not a fraction of it.",
    icon: "M12 3a9 9 0 1 0 9 9 M12 12a3 3 0 1 0 0-.01 M12 12c4-1 6-3 8-2 M12 12c-4 1-6 3-8 2",
    upliftLow: 0.45,
    upliftHigh: 0.85,
    featured: true,
  },
  {
    slug: "water",
    name: "Water Damage",
    short: "Burst pipes, appliance leaks and hidden moisture losses.",
    body: "Water damage spreads fast and is easy for insurers to undervalue. We settle fair, honest claims for burst pipes, appliance leaks and the structural drying work that follows.",
    icon: "M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12Z",
    upliftLow: 0.35,
    upliftHigh: 0.7,
    featured: true,
  },
  {
    slug: "roof",
    name: "Roof & Exterior",
    short: "Roof repair, replacement and exterior storm damage.",
    body: "We help home and business owners recover the real cost of roof repair or replacement through roof and exterior coverage, including damage insurers try to write off as wear and tear.",
    icon: "M3 12 12 4l9 8 M6 11v8h12v-8",
    upliftLow: 0.4,
    upliftHigh: 0.75,
    featured: true,
  },
  {
    slug: "fire",
    name: "Fire Damage",
    short: "Structure, smoke and contents loss from fire.",
    body: "We act as the intermediary between you and your insurer to ensure you maximize the payout from your fire policy, covering structure, smoke remediation and damaged contents.",
    icon: "M12 3c1 4-2 5-2 8a4 4 0 0 0 8 0c0-2-1-3-2-5 1 4-2 4-2 1 0-2 0-3-0-5Z",
    upliftLow: 0.4,
    upliftHigh: 0.8,
  },
  {
    slug: "flood",
    name: "Flood Damage",
    short: "Rising water and flood-policy losses.",
    body: "Flood claims run through separate policies with their own rules. We investigate and advocate on your behalf to run through the entire flood claim process with your insurer.",
    icon: "M3 14c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 M3 19c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 M5 10l3-5 4 4 3-4 2 5",
    upliftLow: 0.35,
    upliftHigh: 0.7,
  },
  {
    slug: "mold",
    name: "Mold Damage",
    short: "Mold-infected property and remediation coverage.",
    body: "We support homeowners eligible for mold coverage, whether you need reimbursement or to collect on remediation, proving the source and scope insurers often dispute.",
    icon: "M12 13a4 4 0 1 0 0-.01 M12 13V21 M9 19h6 M12 9V3 M9 5l3-2 3 2",
    upliftLow: 0.4,
    upliftHigh: 0.75,
  },
  {
    slug: "sinkhole",
    name: "Sinkhole Damage",
    short: "Structural ground movement and sinkhole activity.",
    body: "Sinkhole claims demand engineering evidence and experience. We bring both to homeowners affected by ground movement so the structural loss is documented and recovered.",
    icon: "M3 9c3 4 15 4 18 0 M5 9c0 6 3 11 7 11s7-5 7-11",
    upliftLow: 0.45,
    upliftHigh: 0.85,
  },
  {
    slug: "hvac",
    name: "HVAC Damage",
    short: "Air conditioning and heating system losses.",
    body: "In Florida, AC is essential. We provide intermediary assistance to secure HVAC damage claims so a failed or damaged system is repaired or replaced under your policy.",
    icon: "M4 5h16v14H4z M8 9v6 M12 9v6 M16 9v6",
    upliftLow: 0.35,
    upliftHigh: 0.7,
  },
  {
    slug: "vandalism-theft",
    name: "Vandalism & Theft",
    short: "Losses from break-ins, theft and vandalism.",
    body: "We protect people against denied claims tied to vandalism and theft, documenting the loss and the damage so your insurer honors the coverage you paid for.",
    icon: "M12 3 4 6v6c0 5 3 8 8 9 5-1 8-4 8-9V6l-8-3Z",
    upliftLow: 0.4,
    upliftHigh: 0.8,
  },
  {
    slug: "denied",
    name: "Denied Claims",
    short: "Unfairly rejected and underpaid claims.",
    body: "We help people with serious property damage whose claims were rejected unfairly. We reopen the file, fix the documentation, and push the insurer to reconsider.",
    icon: "M12 3a9 9 0 1 0 9 9A9 9 0 0 0 12 3Z M8 8l8 8 M16 8l-8 8",
    upliftLow: 0.5,
    upliftHigh: 0.95,
  },
  {
    slug: "commercial",
    name: "Commercial Property",
    short: "Business interruption and commercial structure loss.",
    body: "We assist business owners in filing and settling fair claims for damage to commercial properties, structure, contents and the income lost while you recover.",
    icon: "M4 21V5l8-2v18 M12 21V8l8 3v10 M7 8h2 M7 12h2 M16 13h1 M16 17h1",
    upliftLow: 0.4,
    upliftHigh: 0.85,
  },
];

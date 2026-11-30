// "Who We Serve" pages. One entry per audience; `name` is the menu label.
// Each page targets the searches that audience actually makes.

export type AudienceSection = { h2: string; paragraphs: string[]; bullets?: string[] };

export type Audience = {
  slug: string;
  name: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lede: string;
  summary: string; // card blurb on the hub page
  h2Intro: string;
  intro: string[];
  listHeading: string;
  list: string[];
  sections: AudienceSection[];
  stat?: { figure: string; text: string; source: string };
  faq: { q: string; a: string }[];
  services: string[];
  extraLink?: { href: string; label: string };
  h2Cta: string;
  ctaText?: string;
};

export const AUDIENCES: Audience[] = [
  {
    slug: "homeowners",
    name: "Homeowners",
    title: "Water, Fire & Mold Restoration for Homeowners in Metro Detroit",
    description: "Water damage, fire and smoke, and mold remediation for Metro Detroit homeowners, with or without an insurance claim. 24/7 response, documentation for your adjuster, warranty and financing. Call (313) 771-3673.",
    eyebrow: "For Homeowners",
    h1: "Restoration Services for Metro Detroit Homeowners",
    lede: "Water damage, fire and smoke damage, and mold remediation for your home — whether you’re filing an insurance claim or paying directly for a smaller repair.",
    summary: "Water, fire, and mold restoration for your home. We document insurance claims for your adjuster and handle smaller repairs directly, with a clear price and no claim required.",
    h2Intro: "One Team From the First Call to the Final Repair",
    intro: [
      "When water comes through a ceiling, a basement floods, a kitchen fire fills the house with smoke, or you find mold behind a wall, you need someone who answers the phone and knows what to do next. We respond 24/7, stop the damage, dry and clean what can be saved, remove what can’t, and rebuild — so you aren’t coordinating three different contractors.",
      "We work both ways. For larger losses, we document everything your insurance carrier needs and communicate with your adjuster. For smaller jobs, we give you a straightforward price up front so you can decide whether it’s worth a claim at all.",
    ],
    listHeading: "Common Homeowner Projects",
    list: [
      "Burst pipes and appliance leaks", "Basement flooding and sump pump failures",
      "Sewage backups", "Kitchen fires and smoke damage",
      "Attic, basement, and bathroom mold", "Roof leaks and ceiling damage",
      "Small leaks that don’t need a claim", "Repairs and reconstruction after mitigation",
    ],
    sections: [
      {
        h2: "Insurance Claims: Documented for Your Adjuster",
        paragraphs: [
          "Most sudden water damage, fire, and smoke losses are handled through your homeowners insurance. Your carrier makes the coverage decision, and it relies on documentation to do it. We photograph every affected area, log moisture readings, inventory the materials removed, and write a scope that follows the job from emergency mitigation through repairs.",
          "We’re a preferred vendor for several carriers, including Allstate, American Family, Farmers, The Hanover, The Hartford, and Travelers — but you always have the right to choose your own contractor, whichever carrier you have.",
        ],
        bullets: ["Water damage and burst pipes", "Fire and smoke damage", "Sewage backups", "Mold resulting from a covered water loss"],
      },
      {
        h2: "Non-Insurance Work: A Clear Price, No Claim Required",
        paragraphs: [
          "Not every problem should become a claim. A slow leak under a sink, a small area of basement mold, or a stained ceiling can cost less to fix than your deductible, and some homeowners would rather keep minor losses off their claim history.",
          "For these jobs we work directly with you: we find the source, show you what we found, and give you a straightforward price before any work starts. Financing is available, and our work is backed by a 5-year warranty on remediation and 18 months on repairs.",
        ],
        bullets: ["Minor water damage repairs", "Mold remediation in attics, basements, and bathrooms", "Odor removal", "Rodent and bat dropping cleanup"],
      },
    ],
    faq: [
      { q: "Should I call my insurance company or a restoration company first?", a: "Call us first if water is still spreading — stopping the damage quickly keeps the loss smaller. Then report the claim to your carrier promptly. We document conditions from the moment we arrive, so nothing is lost while you sort out the insurance side." },
      { q: "Will my homeowners insurance cover mold remediation?", a: "It depends on your policy and the cause. Mold resulting from a sudden, covered water loss is often included in that claim, while mold from long-term humidity or maintenance issues usually is not. Your carrier makes that decision; we provide the documentation." },
      { q: "Can I hire you without filing a claim?", a: "Yes. Many of our jobs are paid directly by homeowners. You get a clear price before work starts, and financing is available." },
      { q: "Do you handle repairs after the water or fire cleanup?", a: "Yes. We handle reconstruction — drywall, flooring, paint, cabinets, and more — so the same team takes your home from emergency to finished." },
    ],
    services: ["water-damage-restoration", "fire-smoke-damage", "mold-remediation", "minor-water-damage-repairs", "basement-flood-cleanup", "reconstruction-repairs"],
    h2Cta: "Need Help With Damage to Your Home?",
  },
  {
    slug: "business-owners",
    name: "Business Owners",
    title: "24/7 Commercial Water, Fire & Mold Restoration for Businesses | Metro Detroit",
    description: "Commercial restoration for Metro Detroit businesses: 24/7 emergency response, after-hours work to minimize downtime, and a custom Emergency Response Plan with standby service. Call (313) 771-3673.",
    eyebrow: "For Business Owners",
    h1: "Commercial Restoration for Metro Detroit Businesses",
    lede: "Available 24/7, working after hours to keep your doors open, and ready with an Emergency Response Plan before anything goes wrong.",
    summary: "24/7 commercial water, fire, and mold restoration. We work after hours to limit downtime and can build an Emergency Response Plan so we’re on standby for your property.",
    h2Intro: "Every Hour Closed Costs You Money",
    intro: [
      "For a business, water damage or a fire isn’t only a repair bill — it’s lost sales, idle staff, unhappy customers, and a building that can’t open. We respond 24/7, 365 days a year, and plan the work around your operations so you can stay open wherever it’s safe to do so.",
      "Offices, retail stores, restaurants, medical and dental offices, warehouses, churches, and multi-tenant buildings across Metro Detroit — we contain the affected area, keep the rest of the space usable, and document everything for your commercial insurance claim.",
    ],
    listHeading: "What Business Owners Get",
    list: [
      "24/7 emergency response, including nights and weekends", "After-hours and weekend work to avoid closing",
      "Containment that keeps unaffected areas open", "Commercial-grade extraction and drying equipment",
      "Documentation for commercial insurance and business interruption claims", "A custom Emergency Response Plan for your property",
      "Priority standby during storms and freeze events", "One point of contact from mitigation through rebuild",
    ],
    sections: [
      {
        h2: "After-Hours Work That Keeps You Open",
        paragraphs: [
          "Where the job allows, we schedule demolition, drying setup, cleaning, and repairs outside your business hours. Containment barriers and air filtration separate the work area from customers and staff, and we coordinate access, noise, and equipment placement with you in advance.",
        ],
      },
      {
        h2: "Emergency Response Plan (ERP) and Standby Service",
        paragraphs: [
          "The best time to choose a restoration contractor is before you need one. With an Emergency Response Plan, we walk your property ahead of time and document shutoff locations, building systems, access instructions, key contacts, and priority areas. When something happens, your call goes straight to a team that already knows your building — no intake, no searching for an available contractor while damage spreads.",
          "ERP clients get priority dispatch during high-demand events like major storms and freeze-ups, when many contractors are at capacity.",
        ],
        bullets: ["Shutoff locations for water, gas, and electric documented", "Contact hierarchy: who we call, in what order", "Property layout, access, and priority areas on file", "Priority dispatch during storms and freeze events", "Insurance documentation protocols set in advance"],
      },
    ],
    faq: [
      { q: "Can you work around our business hours?", a: "Yes. When the job allows, we schedule work for evenings, overnight, and weekends, and contain the affected area so the rest of your space can stay open." },
      { q: "What is an Emergency Response Plan (ERP)?", a: "An ERP is a pre-loss plan for your property. We document shutoffs, building systems, contacts, and priorities before anything happens, so when you call, we dispatch immediately with everything we need already on file." },
      { q: "Do you help with commercial insurance claims?", a: "We provide the documentation your carrier needs — photos, moisture logs, material inventories, and a written scope — and communicate with your adjuster. Coverage decisions, including business interruption, are made by your carrier." },
      { q: "Are you really available 24/7?", a: "Yes. Call (313) 771-3673 any time, day or night." },
    ],
    services: ["water-damage-restoration", "emergency-water-removal", "fire-smoke-damage", "mold-remediation", "sewage-cleanup", "reconstruction-repairs"],
    extraLink: { href: "/commercial-mitigation-plan/", label: "Set up an Emergency Response Plan" },
    h2Cta: "Protect Your Business Before the Next Emergency",
    ctaText: "Call now for emergency service, or ask about setting up an Emergency Response Plan for your property.",
  },
  {
    slug: "property-managers",
    name: "Property Managers",
    title: "Water Damage & Mold Remediation for Property Managers & Landlords | Metro Detroit",
    description: "Restoration for Metro Detroit property managers and landlords: fast water damage mitigation, mold remediation with documentation, tenant communication, and reduced liability. 24/7. Call (313) 771-3673.",
    eyebrow: "For Property Managers",
    h1: "Restoration for Property Managers & Landlords in Metro Detroit",
    lede: "Fast mitigation that protects your buildings, and documented mold remediation that protects you when tenants are involved.",
    summary: "Fast water damage mitigation across your portfolio, plus documented mold remediation that helps limit liability when tenants report mold.",
    h2Intro: "Protect the Property and Protect Yourself",
    intro: [
      "Managing rental property means a leak in one unit can become damage in three, and a tenant’s mold complaint can turn into a dispute. We respond 24/7 to stop water damage fast, keep the loss contained to as few units as possible, and document every step so you have a clear record.",
      "We work with apartment communities, condo associations, single-family rental portfolios, and commercial landlords across Metro Detroit, and we communicate directly with tenants, owners, and adjusters so you’re not stuck in the middle.",
    ],
    listHeading: "How We Help Property Managers",
    list: [
      "24/7 response to unit leaks, floods, and sewage backups", "Mitigation that limits damage to neighboring units",
      "Mold inspections and remediation with written documentation", "Tenant coordination and scheduling around occupied units",
      "Photo reports for owners, boards, and adjusters", "Unit turnover repairs and reconstruction",
      "Odor removal and rodent/bat cleanup", "One contact for the whole portfolio",
    ],
    sections: [
      {
        h2: "Mitigating Water Damage Before It Spreads",
        paragraphs: [
          "In multi-unit buildings, water travels — through ceilings, along floor joists, and into the unit below. The faster extraction and drying starts, the fewer units are affected, the less material has to be removed, and the lower the claim. We map moisture in adjacent units, not only the one where the leak started, so hidden damage doesn’t become a mold problem weeks later.",
        ],
      },
      {
        h2: "Mold, Tenants, and Liability",
        paragraphs: [
          "Mold complaints are one of the most common sources of landlord-tenant disputes. When a tenant reports mold, a prompt, professional response — and a paper trail showing what was found and what was done — is your best protection.",
          "We inspect the area, identify the moisture source, remediate following IICRC S520 industry standards, and provide a written report with photos. That documentation shows the issue was taken seriously and handled properly, which matters if the complaint escalates, the unit is re-inspected, or the tenant moves out. We are not attorneys and can’t give legal advice, but thorough records help your legal and insurance advisors.",
        ],
        bullets: ["Prompt response to tenant mold complaints", "Moisture source identified, not only the visible mold", "Remediation to IICRC S520 standards", "Written report with before-and-after photos", "Optional post-remediation verification testing"],
      },
    ],
    faq: [
      { q: "Can you work in occupied units?", a: "Yes. We schedule with tenants, use containment and HEPA filtration to keep work areas separated, and keep disruption to a minimum." },
      { q: "What documentation do I get for a mold job?", a: "A written report with photos of conditions before, during, and after remediation, the moisture source identified, the scope of work performed, and verification results when testing is included." },
      { q: "Can you cover multiple properties?", a: "Yes. We serve properties across Wayne, Oakland, Macomb, Washtenaw, and Livingston Counties and can set up an Emergency Response Plan for your portfolio." },
      { q: "Do you communicate with owners and adjusters?", a: "Yes. We provide photo reports and scopes to owners, boards, and insurance adjusters so everyone works from the same information." },
    ],
    services: ["water-damage-restoration", "mold-remediation", "sewage-cleanup", "pipe-burst-cleanup", "rodent-bat-remediation", "reconstruction-repairs"],
    extraLink: { href: "/commercial-mitigation-plan/", label: "Set up a portfolio Emergency Response Plan" },
    h2Cta: "Need a Restoration Partner for Your Properties?",
  },
  {
    slug: "realtors",
    name: "Realtors",
    title: "Mold, Odor & Rodent Remediation for Realtors | Real Estate Restoration Metro Detroit",
    description: "Help for Metro Detroit realtors when an inspection finds mold, odor, or rodent and bat droppings: fast quotes, remediation before closing, and documentation buyers trust. Call (313) 771-3673.",
    eyebrow: "For Realtors",
    h1: "Mold, Odor & Rodent Remediation for Realtors in Metro Detroit",
    lede: "When a home inspection turns up mold, odor, or droppings in the attic, we provide fast quotes, remediation that fits your closing timeline, and documentation buyers and lenders can rely on.",
    summary: "Fast quotes and remediation for mold, odor, and rodent or bat droppings found during inspections, with documentation that keeps deals on track.",
    h2Intro: "Keep the Deal Moving After an Inspection Finding",
    intro: [
      "Few things stall a sale like the word “mold” in an inspection report. Attic mold on roof sheathing, a musty basement, pet or smoke odor, and mouse or bat droppings in the insulation are some of the most common findings in Metro Detroit homes — and buyers get nervous fast.",
      "We work with listing and buyer’s agents to get eyes on the problem quickly, provide a clear written quote you can use in negotiations, complete the work on your timeline, and deliver a report with photos showing what was found and what was done.",
    ],
    listHeading: "Common Inspection Findings We Handle",
    list: [
      "Attic mold on roof sheathing", "Basement and crawlspace mold",
      "Musty, pet, smoke, or tobacco odor", "Mouse and rat droppings in attics and basements",
      "Bat guano and contaminated attic insulation", "Moisture and water staining",
      "Leaks found during inspection", "Post-remediation verification for buyers",
    ],
    sections: [
      {
        h2: "Mold Remediation Before Closing",
        paragraphs: [
          "Attic and basement mold are frequent inspection findings, usually caused by poor ventilation, bath fans venting into the attic, or past moisture. We identify the cause, remediate the affected areas following IICRC S520 standards, and correct contributing issues like ventilation baffles or bath exhaust ducting when needed. Our remediation work carries a 5-year warranty — a reassuring line item for buyers.",
        ],
      },
      {
        h2: "Rodent and Bat Dropping Cleanup",
        paragraphs: [
          "Droppings and urine-soaked insulation in the attic are a red flag for buyers and their inspectors. After pest control or wildlife exclusion is complete, we remove droppings, guano, and contaminated insulation, disinfect and deodorize the space, and coordinate new insulation if needed.",
        ],
      },
      {
        h2: "Odor Removal for Listings",
        paragraphs: [
          "Smoke, tobacco, pet, and musty odors hurt showings and offers. We find the source and treat it — cleaning, sealing, and deodorizing rather than masking — so the home smells clean on the day buyers walk in.",
        ],
      },
    ],
    faq: [
      { q: "How fast can you provide a quote?", a: "We schedule inspections quickly and provide a written quote you can share with your client and the other side of the transaction." },
      { q: "Can you finish before the closing date?", a: "Most mold, odor, and rodent cleanup jobs are completed within a few days. Tell us your closing date and we’ll schedule around it." },
      { q: "Do buyers get documentation?", a: "Yes. We provide a report with before-and-after photos and the scope performed, and post-remediation verification testing is available." },
      { q: "Is your work warrantied?", a: "Yes — 5 years on remediation work and 18 months on repairs." },
    ],
    services: ["mold-remediation", "rodent-bat-remediation", "minor-water-damage-repairs", "reconstruction-repairs"],
    h2Cta: "Inspection Found Mold, Odor, or Droppings?",
    ctaText: "Call now or send us the inspection findings, and we’ll get you a written quote fast.",
  },
  {
    slug: "contractors",
    name: "Contractors",
    title: "Restoration Partner for HVAC, Plumbing, Roofing & Remodeling Contractors | Metro Detroit",
    description: "A restoration partner for Metro Detroit HVAC companies, plumbers, roofers, and remodelers: we handle the water damage, mold, and smoke cleanup your crews find, and send your trade work back to you. Call (313) 771-3673.",
    eyebrow: "For Contractors",
    h1: "A Restoration Partner for Metro Detroit Contractors",
    lede: "HVAC companies, plumbers, roofers, remodelers, and general contractors: when your crew finds water damage or mold on the job, we handle the restoration and send your trade work back to you.",
    summary: "HVAC, plumbing, roofing, and remodeling contractors: we handle the water damage and mold your crews uncover, and send your trade work back to you.",
    h2Intro: "You Find It, We Fix It, Everyone Keeps Their Work",
    intro: [
      "Trade contractors are often the first to find hidden damage: the plumber who opens a wall to a rotted subfloor, the HVAC tech who spots mold on a furnace or in the ductwork, the roofer who finds wet, moldy sheathing, or the remodeler who pulls cabinets off a wet wall. That work usually isn’t in your scope — and it can hold up your job.",
      "Refer it to us. We respond fast, handle the drying, mold remediation, and documentation, and get the area ready for you to finish. We don’t compete for your trade work; when we find HVAC, plumbing, roofing, or remodeling needs, we send them back to you.",
    ],
    listHeading: "Contractors We Work With",
    list: [
      "HVAC and furnace companies", "Plumbers and drain specialists",
      "Roofing contractors", "Remodelers and kitchen and bath contractors",
      "General contractors and builders", "Basement waterproofing companies",
      "Insulation contractors", "Pest control and wildlife exclusion companies",
    ],
    sections: [
      {
        h2: "How It Works for Each Trade",
        paragraphs: [
          "Every referral gets a fast response, clear communication with you and your customer, and a clean handoff when the area is ready for your crew.",
        ],
        bullets: [
          "HVAC: mold on furnaces, air handlers, and around ductwork; air quality concerns your techs find",
          "Plumbers: water damage behind walls and under floors after a leak or burst pipe",
          "Roofers: wet or moldy roof sheathing and attic mold ahead of a reroof",
          "Remodelers: hidden water damage and mold found during demolition",
          "Pest control and wildlife: rodent dropping and bat guano cleanup after exclusion",
        ],
      },
      {
        h2: "Insurance Documentation Your Customer Needs",
        paragraphs: [
          "When the damage is a sudden loss, your customer may have an insurance claim. We document conditions, moisture readings, and materials removed so the claim is supported — and the repair work, including yours, can move forward.",
        ],
      },
    ],
    faq: [
      { q: "Will you take my trade work?", a: "No. We focus on mitigation, remediation, and restoration. When we find HVAC, plumbing, roofing, or remodeling needs, we refer them back to the contractor who sent us the job." },
      { q: "How fast can you respond to a referral?", a: "We’re available 24/7 and respond quickly, so your project isn’t stalled waiting on cleanup." },
      { q: "Do you offer a referral partnership?", a: "Yes. Call us to talk about how we can work together on referrals in both directions." },
    ],
    services: ["water-damage-restoration", "mold-remediation", "pipe-burst-cleanup", "rodent-bat-remediation", "fire-smoke-damage", "reconstruction-repairs"],
    h2Cta: "Found Water Damage or Mold on a Job?",
    ctaText: "Call us and we’ll get there fast — or call to talk about a referral partnership.",
  },
  {
    slug: "insurance-agents",
    name: "Insurance Agents",
    title: "Restoration Partner for Insurance Agents | Smoother Claims, Better Retention | Metro Detroit",
    description: "Insurance agents in Metro Detroit: a restoration partner that responds 24/7, documents every claim thoroughly, and keeps your clients informed — so a claim becomes a reason to stay. Call (313) 771-3673.",
    eyebrow: "For Insurance Agents",
    h1: "A Restoration Partner That Helps You Keep Your Clients",
    lede: "A bad claims experience is one of the main reasons policyholders leave. We make the restoration side of a claim fast, clear, and well documented — so your clients come out of a loss trusting you more, not less.",
    summary: "A bad claim is a top reason clients switch carriers. We respond 24/7, document every loss thoroughly, and keep your clients informed so claims build loyalty.",
    h2Intro: "The Claim Is Where Clients Decide to Stay or Go",
    intro: [
      "Your clients buy a policy for the day something goes wrong. When that day comes, their experience with the claim — how fast someone shows up, how clearly the process is explained, how long the repairs drag on — shapes how they feel about their coverage and about you.",
      "Refer your clients to a restoration contractor you can trust. We respond 24/7, explain the process in plain language, document the loss the way adjusters need it, and keep the job moving from mitigation through rebuild. Your client gets a smooth experience, and you get a client who renews.",
    ],
    stat: {
      figure: "83%",
      text: "of U.S. consumers say they would switch insurance carriers because of a poor claims experience.",
      source: "Invoice Cloud, 2025 Consumer Claims Experiences Survey",
    },
    listHeading: "What Your Clients Get",
    list: [
      "24/7 emergency response, often same day", "A clear explanation of the process from the first visit",
      "Thorough photo, moisture, and material documentation", "Direct, professional communication with the adjuster",
      "Regular updates so clients aren’t left wondering", "Mitigation and reconstruction under one roof",
      "Accurate scopes — no inflated estimates", "5-year warranty on remediation, 18 months on repairs",
    ],
    sections: [
      {
        h2: "How We Smooth Out the Claims Process",
        paragraphs: [
          "Most claim frustration comes from delays, confusion, and disputes over scope. We address all three: we start mitigation quickly to keep the loss small, we set expectations with your client at the first visit, and we provide documentation complete enough that the adjuster can review the scope without back-and-forth.",
          "We don’t act as a public adjuster or make coverage decisions, and we don’t inflate scopes. Accurate, well-documented claims are better for your client, the carrier, and your book of business.",
        ],
        bullets: ["Fast mitigation keeps losses — and claim costs — smaller", "Clear expectations set with the policyholder up front", "Documentation built for adjuster review", "One contractor from emergency through rebuild"],
      },
      {
        h2: "Preferred Vendor for Major Carriers",
        paragraphs: [
          "We’re a preferred vendor for several carriers, including Allstate, American Family, Farmers, The Hanover, The Hartford, and Travelers, and we work with independent and captive agents across Wayne, Oakland, Macomb, Washtenaw, and Livingston Counties.",
        ],
      },
    ],
    faq: [
      { q: "How do I refer a client?", a: "Call us at (313) 771-3673 or have your client call directly and mention your agency. We’ll respond quickly and can keep you updated on the job if your client agrees." },
      { q: "Do you advocate for higher claim payouts?", a: "No. We document actual conditions accurately and communicate with the adjuster. Coverage decisions are made by the carrier based on the policy." },
      { q: "What kinds of losses do you handle?", a: "Water damage, burst pipes, sewage backups, fire and smoke damage, mold, biohazard cleanup, and the reconstruction that follows." },
    ],
    services: ["water-damage-restoration", "fire-smoke-damage", "sewage-cleanup", "mold-remediation", "biohazard-cleanup", "reconstruction-repairs"],
    extraLink: { href: "/insurance-help/", label: "See how we document claims" },
    h2Cta: "Want a Restoration Partner Your Clients Will Thank You For?",
    ctaText: "Call us to talk about referrals, or send your next client our way.",
  },
];

export const audienceBySlug = (slug: string) => AUDIENCES.find((a) => a.slug === slug);

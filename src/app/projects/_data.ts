export type Project = {
  title: string
  slug: string
  summary: string
  image: string
  tags: string[]
  date: string
  roles: string[]
  tools: string[]
  content: string
  gallery?: string[]
}

export const projects: Project[] = [
  {
    title: "Button-Fly 501s Pattern Recreation",
    slug: "501s",
    summary: "Drafting standard American jeans with button fly and felled seams. Historical details and fit iterations.",
    image: "/newportfolio/images/projects/501s-cover.svg",
    tags: ["Pattern Design", "Sustainability"],
    date: "2025-08-01",
    roles: ["Designer", "Patternmaker"],
    tools: ["Seamly2D", "Laser cutter"],
    content: "Laser nesting reduces waste in denim and pocketing. Draft, grade, cut, sew, fit, iterate. Next: grading refinement and student kit publish."
  },
  {
    title: "Type 3 Denim Jacket Pattern",
    slug: "type3",
    summary: "Armscye mobility, yoke and pleats, cuff and waistband details with historical context.",
    image: "/newportfolio/images/projects/type3-cover.svg",
    tags: ["Pattern Design", "Research"],
    date: "2025-08-01",
    roles: ["Designer"],
    tools: ["Seamly2D", "Laser cutter"],
    content: "Type 3 block exploration and evolution. Sleeve mobility and waistband geometry. Muslin to denim prototype with durable seam construction."
  },
  {
    title: "Seamly2D Web App Mini",
    slug: "seamlyweb",
    summary: "A web helper for students who don't have a laptop at the moment.",
    image: "/newportfolio/images/projects/seamly-cover.svg",
    tags: ["Web Tools", "Teaching"],
    date: "2025-08-01",
    roles: ["Developer"],
    tools: ["Next.js", "TypeScript"],
    content: "Quick drafting references and small edits for staff/students working without their bag. Roadmap: measurements library, export templates, example blocks."
  },
  {
    title: "Aquaponics Sensor Suite with AI Coach",
    slug: "aquaponics",
    summary: "Sensors with an AI assistant recommending feeding time (auto-feeder on the roadmap).",
    image: "/newportfolio/images/projects/aquaponics-cover.svg",
    tags: ["Sensors", "AI", "Sustainability"],
    date: "2025-08-01",
    roles: ["Builder", "Developer"],
    tools: ["Raspberry Pi", "Python"],
    content: "pH, TDS, temperature, and flow with dashboard. AI suggests feeding from TDS spikes and fish activity patterns. Basil and peppers thriving through the fall."
  },
  {
    title: "Cloud Chamber with Wood Base",
    slug: "cloudchamber",
    summary: "Wood base used for insulation after aluminum frame leaked heat.",
    image: "/newportfolio/images/projects/cloud-chamber-cover.svg",
    tags: ["Fabrication", "Research"],
    date: "2025-08-01",
    roles: ["Builder"],
    tools: ["Peltier modules", "Woodworking"],
    content: "After trials with Peltiers, aluminum framed the heat path and capped cool-down at ~-10°F. Wood's trapped air improved insulation and particle tracks."
  },
  {
    title: "CNC Spatulas & Burger Press",
    slug: "cnc",
    summary: "CAD to CNC plates and half-inch pins on a CNC lathe; hand-finished. DFW small-batch quality.",
    image: "/newportfolio/images/projects/cnc-tools-cover.svg",
    tags: ["Fabrication"],
    date: "2025-08-02",
    roles: ["Designer", "Fabricator"],
    tools: ["CAD", "CNC router", "CNC lathe"],
    content: "Full workflow: CAD design, toolpaths, CNC cut, pins turned on lathe, edges finished by hand. Photos incoming."
  }
]

export const getProjectBySlug = (slug: string) => projects.find(p => p.slug === slug)
import hillsAerial from "../assets/hills/hills-aerial.jpg";
import hillsPonds from "../assets/hills/hills-ponds.jpg";
import hillsPumpStation from "../assets/hills/hills-pump-station.jpg";
import hillsOperationsBuilding from "../assets/hills/hills-operations-building.jpg";
import hillsSettlingTank from "../assets/hills/hills-settling-tank.jpg";
import hillsSiteLayout from "../assets/hills/hills-site-layout.jpg";
import hillsProcessFlow from "../assets/hills/hills-process-flow.jpg";

// ─── Projects ─────────────────────────────────────────────────────────────
// To add another project, copy an entry below and change `status` to
// "ongoing" or "completed". The Projects section groups them automatically.
export const PROJECTS = [
  {
    id: "the-hills-wwtw",
    status: "ongoing", // "ongoing" | "completed"
    stage: "Detailed design", // shown next to the status badge
    projectNo: "26001",
    name: "The Hills Wastewater Treatment Works",
    category: "Wastewater Treatment Facilities Design",
    location: "Harare, Zimbabwe",
    client: "Sunshine Developments (Pvt) Ltd / WestProp",
    image: hillsAerial,
    summary:
      "A wastewater treatment plant that intercepts an existing municipal sewer line and treats part of the flow to irrigation quality, giving The Hills Golf Course a sustainable source of water and reducing reliance on potable and groundwater supplies.",
    stats: [
      { value: "2,000", unit: "m³/day", label: "Design treatment capacity" },
      { value: "1,000", unit: "m³/day", label: "Initial irrigation demand" },
      { value: "2,708", unit: "m³", label: "Total pond volume" },
      { value: "2 × 110", unit: "m³/hr", label: "Duty / standby pumps" },
    ],
    scope: [
      "Sewer interception and pump station",
      "Screening and grit removal",
      "Primary settling tanks",
      "Aerobic and sterilisation ponds",
      "Nanobubble aeration and BAC units",
      "Pipelines, structures and site layout",
    ],
    process: [
      {
        title: "Pump station",
        desc: "Underground reinforced concrete wet well with two submersible macerator pumps lifting a controlled flow from the municipal sewer.",
      },
      {
        title: "Screening & grit",
        desc: "Manual screen and grit channel housed in the operations building remove coarse solids and grit.",
      },
      {
        title: "Primary settling",
        desc: "Two reinforced concrete settling tanks in series remove settleable solids and reduce the load on the ponds.",
      },
      {
        title: "Aerobic ponds",
        desc: "Two ponds in series using nanobubble aeration and biological treatment media to break down organic pollutants.",
      },
      {
        title: "Sterilisation pond",
        desc: "A final polishing pond improves effluent quality before it is transferred to the irrigation system.",
      },
    ],
    highlights: [
      "Screenings and sludge are never returned to the municipal sewer; the plant has its own residuals handling.",
      "Layout follows the site topography so flow moves between stages by gravity wherever practicable.",
      "Runs at reduced flows in low-demand periods while keeping the biological process active.",
    ],
    gallery: [
      { src: hillsAerial, caption: "Aerial impression of the treatment works" },
      { src: hillsSiteLayout, caption: "Proposed site layout" },
      { src: hillsProcessFlow, caption: "Process flow diagram" },
      { src: hillsPonds, caption: "Aerobic and sterilisation ponds with BAC units" },
      { src: hillsPumpStation, caption: "Pump station arrangement" },
      { src: hillsSettlingTank, caption: "Primary settling tanks" },
      { src: hillsOperationsBuilding, caption: "Operations building" },
    ],
  },
];

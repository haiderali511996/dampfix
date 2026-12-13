/** Surface-by-surface application steps, taken from the Purex Damp-Fix product manual. */
export type Guide = {
  id: string;
  name: string;
  problem: string;
  english: string;
  img: string;
  alt: string;
  steps: { ur: string; en: string }[];
  note?: string;
};

const SECOND = { ur: "Khushk honay dein, phir doosra coat lagayein", en: "Let it dry, then apply the second coat." };
const CRACKS = { ur: "Cracks aur joints ko bhar dein", en: "Fill the cracks and joints completely." };

export const GUIDES: Guide[] = [
  {
    id: "wall", name: "Deewar", problem: "Deewar ki nami", english: "Damp walls",
    img: "before-wall", alt: "Wall with damp streaks and flaking plaster",
    steps: [
      { ur: "Deewar ko achi tarah saaf karein aur scrape karein", en: "Clean and scrape the wall thoroughly." },
      { ur: "Pehla coat Damp-Fix lagayein", en: "Apply the first coat of Damp-Fix." },
      SECOND,
      { ur: "Uske upar wall putty karein", en: "Apply wall putty over it." },
      { ur: "Phir apna paint karein", en: "Now apply the paint you want." },
    ],
  },
  {
    id: "roof", name: "Chhat", problem: "Chhat ki nami", english: "Leaking roofs",
    img: "before-roof", alt: "Cracked roof surface with water running through",
    steps: [
      { ur: "Chhat ko achi tarah saaf karein aur scrape karein", en: "Clean and scrape the roof thoroughly." },
      { ur: "Cracks ko bhar dein", en: "Fill all cracks and holes with putty." },
      { ur: "Pehla coat Damp-Fix roller se lagayein", en: "Apply the first coat of Damp-Fix with a roller." },
      SECOND,
      { ur: "Chhat par paani khara na honay dein", en: "Make sure no water pools on the roof." },
    ],
  },
  {
    id: "bathroom", name: "Bathroom", problem: "Bathroom ki nami", english: "Damp bathrooms",
    img: "before-bathroom", alt: "Bathroom wall with seepage and peeling paint",
    steps: [
      { ur: "Bathroom ki deewar aur farsh ko achi tarah saaf aur khushk karein", en: "Clean and dry the bathroom wall and floor thoroughly." },
      { ur: "Tiles ke joints aur cracks ko bhar dein", en: "Fill the tile joints and cracks." },
      { ur: "Pehla coat Damp-Fix brush se lagayein", en: "Apply the first coat of Damp-Fix with a brush." },
      SECOND,
      { ur: "Uske upar tiles ya paint karein", en: "Now lay tiles or paint on top." },
    ],
  },
  {
    id: "tank", name: "Tanki", problem: "Tanki ki leakage", english: "Leaking water tanks",
    img: "before-tank", alt: "Cracked cement water tank with damp patches",
    steps: [
      { ur: "Tanki ko khaali kar ke achi tarah saaf aur khushk karein", en: "Empty the tank, then clean and dry it completely." },
      CRACKS,
      { ur: "Pehla coat Damp-Fix brush se andar lagayein", en: "Apply the first coat of Damp-Fix inside with a brush." },
      SECOND,
      { ur: "Poori tarah khushk honay ke baad paani bharein", en: "Fill with water only after it is completely dry." },
    ],
    note: "For drinking-water tanks, confirm suitability with Purex before you coat the inside.",
  },
  {
    id: "floor", name: "Farsh", problem: "Farsh aur raft pad ki nami", english: "Floors and raft pads",
    img: "before-floor", alt: "Cracked concrete floor with damp patches",
    steps: [
      { ur: "Farsh ya pad ko achi tarah saaf aur khushk karein", en: "Clean and dry the floor or pad thoroughly." },
      CRACKS,
      { ur: "Pehla coat Damp-Fix brush ya roller se lagayein", en: "Apply the first coat of Damp-Fix with a brush or roller." },
      SECOND,
      { ur: "High-rise ke pad par coating ke baad uske upar protection layer dein", en: "On a high-rise raft pad, lay a protective layer over the coating." },
    ],
  },
  {
    id: "side-wall", name: "Side wall", problem: "Home side wall", english: "Exposed side walls",
    img: "before-side-wall", alt: "Narrow gap between two buildings with damp, stained side walls",
    steps: [
      { ur: "Home side wall ko achi tarah saaf aur khushk karein", en: "Clean and dry the side wall thoroughly." },
      CRACKS,
      { ur: "Pehla coat Damp-Fix brush ya roller se lagayein", en: "Apply the first coat of Damp-Fix with a brush or roller." },
      SECOND,
      { ur: "Agla ghar banne se pehle coating ko poori tarah khushk honay dein", en: "Let the coating dry fully before the next house is built against it, so no seepage comes between the two." },
    ],
  },
  {
    id: "shed", name: "Tin / fiber shed", problem: "Tin aur fiber shed ki chhat", english: "Tin and fiber sheds",
    img: "before-shed", alt: "Rusty corrugated tin roof with leaks at the screw points",
    steps: [
      { ur: "Shed ko saaf karein, mitti aur zang saaf karein", en: "Clean the sheet. Remove dirt and rust thoroughly." },
      { ur: "Tamam pech, stud, clamp aur joints ko check karein", en: "Check every screw, stud, clamp and joint." },
      { ur: "Pehla coat Damp-Fix pech aur joints par achi tarah lagayein", en: "Work the first coat of Damp-Fix well into the screws and joints." },
      { ur: "Khushk honay dein, phir doosra coat poori chhat par lagayein", en: "Let it dry, then apply the second coat over the whole roof." },
      { ur: "Barish se pehle coating ko poori tarah khushk honay dein", en: "Let the coating dry completely before it rains." },
    ],
  },
];

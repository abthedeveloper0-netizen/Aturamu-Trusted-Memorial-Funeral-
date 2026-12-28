export type GalleryOrientation = "landscape" | "square" | "portrait";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category:
    | "hero"
    | "ambulance"
    | "interstate"
    | "caskets"
    | "pallbearers";
  width: number;
  height: number;
  orientation: GalleryOrientation;
  objectPosition: string;
  heroEligible?: boolean;
  lowRes?: boolean;
}

/**
 * Highest-resolution landscape photographs for the Hero showcase carousel.
 * All images verified >= 960px wide with aspect ratios between 1.33 and 1.78.
 */
export const heroGallery: GalleryImage[] = [
  {
    id: "hero-team-canopy",
    src: "/media/optimized/hero-fleet-04.webp",
    alt: "Uniformed Aturamu Memorial ceremonial band and protocol team gathered before a draped canopy",
    caption: "Uniformed ceremonial band & protocol team prepared for multi-day rites",
    category: "hero",
    width: 1008,
    height: 756,
    orientation: "landscape",
    objectPosition: "center 22%",
    heroEligible: true,
  },
  {
    id: "hero-interstate-escort",
    src: "/media/optimized/interstate-01.webp",
    alt: "White ceremonial SUV and traditional escort team standing in formation",
    caption: "Ceremonial escort vehicle & traditional pallbearer protocol",
    category: "interstate",
    width: 960,
    height: 540,
    orientation: "landscape",
    objectPosition: "center 25%",
    heroEligible: true,
  },
  {
    id: "hero-brass-band",
    src: "/media/optimized/hero-fleet-01.webp",
    alt: "Ceremonial brass and drum ensemble performing in coordinated blue attire",
    caption: "Live ceremonial brass & drum ensemble for homegoing processions",
    category: "hero",
    width: 1016,
    height: 574,
    orientation: "landscape",
    objectPosition: "center 25%",
    heroEligible: true,
  },
  {
    id: "hero-marching-band",
    src: "/media/optimized/hero-fleet-05.webp",
    alt: "Marching drum and brass ensemble dressed in cream and gold ceremonial uniforms",
    caption: "Procession band leading dignified family farewells",
    category: "hero",
    width: 1016,
    height: 762,
    orientation: "landscape",
    objectPosition: "center 20%",
    heroEligible: true,
  },
  {
    id: "hero-procession-wreath",
    src: "/media/optimized/hero-fleet-02.webp",
    alt: "Wreath bearer and ceremonial dancers leading a joyful homegoing procession",
    caption: "Traditional celebration-of-life procession & floral wreath tribute",
    category: "hero",
    width: 960,
    height: 540,
    orientation: "landscape",
    objectPosition: "center 22%",
    heroEligible: true,
  },
];

/**
 * Vehicle & Emergency Dispatch Carousel (portrait/square photos handled with
 * ambient blurred espresso backdrop so zero distortion or cropping occurs).
 */
export const ambulanceGallery: GalleryImage[] = [
  {
    id: "amb-01",
    src: "/media/optimized/ambulance-01.webp",
    alt: "Dressed Mercedes ceremonial vehicle staged for procession duty",
    caption: "Ceremonial transfer vehicle prepared with soft ribbon drapery",
    category: "ambulance",
    width: 756,
    height: 1008,
    orientation: "portrait",
    objectPosition: "center 40%",
  },
  {
    id: "amb-02",
    src: "/media/optimized/ambulance-02.webp",
    alt: "Floral-draped Cadillac funeral hearse staged under canopy",
    caption: "Executive ceremonial hearse dressed with floral family tribute",
    category: "ambulance",
    width: 825,
    height: 1100,
    orientation: "portrait",
    objectPosition: "center 38%",
  },
  {
    id: "amb-03",
    src: "/media/optimized/ambulance-03.webp",
    alt: "White luxury SUV escort vehicle parked at dusk",
    caption: "Luxury SUV escort unit (framed compactly to preserve source sharpness)",
    category: "ambulance",
    width: 486,
    height: 358,
    orientation: "landscape",
    objectPosition: "center",
    lowRes: true,
  },
];

/**
 * Interstate & Ceremonial Repatriation Fleet Carousel.
 */
export const interstateGallery: GalleryImage[] = [
  {
    id: "int-01",
    src: "/media/optimized/interstate-01.webp",
    alt: "White ceremonial SUV and escort team in matching traditional attire",
    caption: "Lead escort unit & traditional protocol team",
    category: "interstate",
    width: 960,
    height: 540,
    orientation: "landscape",
    objectPosition: "center 25%",
  },
  {
    id: "int-02",
    src: "/media/optimized/interstate-02.webp",
    alt: "Long-distance ceremonial vehicle prepared for highway transit",
    caption: "Interstate transit hearse ready for cross-state corridors",
    category: "interstate",
    width: 1016,
    height: 729,
    orientation: "landscape",
    objectPosition: "center",
  },
  {
    id: "int-03",
    src: "/media/optimized/interstate-03.webp",
    alt: "Regional hearse and escort vehicle prepared for departure",
    caption: "Regional corridor transit vehicle",
    category: "interstate",
    width: 974,
    height: 1080,
    orientation: "square",
    objectPosition: "center 35%",
  },
  {
    id: "int-04",
    src: "/media/optimized/interstate-04.webp",
    alt: "Interstate ceremonial hearse prepared for South-West and South-East corridors",
    caption: "Long-distance ceremonial hearse",
    category: "interstate",
    width: 974,
    height: 970,
    orientation: "square",
    objectPosition: "center 35%",
  },
  {
    id: "int-05",
    src: "/media/optimized/interstate-05.webp",
    alt: "Dedicated transit unit for family repatriation logistics",
    caption: "State-to-state repatriation logistics unit",
    category: "interstate",
    width: 750,
    height: 998,
    orientation: "portrait",
    objectPosition: "center 35%",
  },
  {
    id: "int-06",
    src: "/media/optimized/interstate-06.webp",
    alt: "Executive transport vehicle on standby for interstate funeral transfer",
    caption: "Executive escort & interstate standby unit",
    category: "interstate",
    width: 750,
    height: 998,
    orientation: "portrait",
    objectPosition: "center 35%",
  },
];

/**
 * Editorial Collage — Caskets, Ceremonial Procession & Pallbearers.
 * Mixed aspect ratios are grouped cleanly inside bento tiles with zero stretching
 * and click-to-expand lightbox viewing.
 */
export const showroomCollageGallery: GalleryImage[] = [
  {
    id: "casket-01",
    src: "/media/optimized/casket-01.webp",
    alt: "Selection of white and metallic blue caskets with gold cross ornaments in showroom",
    caption: "Showroom casket range with white, blue, and gold-finished options",
    category: "caskets",
    width: 1280,
    height: 960,
    orientation: "landscape",
    objectPosition: "center",
  },
  {
    id: "casket-02",
    src: "/media/optimized/casket-02.webp",
    alt: "Crafted casket finish showcased inside the Aturamu Memorial showroom",
    caption: "Polished ceremonial casket selection",
    category: "caskets",
    width: 825,
    height: 1100,
    orientation: "portrait",
    objectPosition: "center",
  },
  {
    id: "casket-03",
    src: "/media/optimized/casket-03.webp",
    alt: "Dignified casket interior and brass hardware detail",
    caption: "Showroom craftsmanship & hardware detail",
    category: "caskets",
    width: 810,
    height: 1080,
    orientation: "portrait",
    objectPosition: "center",
  },
  {
    id: "pall-01",
    src: "/media/optimized/pallbearers-01.webp",
    alt: "Uniformed pallbearers and protocol coordinators in formal ceremonial attire",
    caption: "Uniformed pallbearers & graveside protocol team",
    category: "pallbearers",
    width: 750,
    height: 1080,
    orientation: "portrait",
    objectPosition: "center 20%",
  },
  {
    id: "pall-02",
    src: "/media/optimized/pallbearers-02.webp",
    alt: "Ceremonial escort and pallbearer team dressed in coordinated traditional uniform",
    caption: "Ceremonial escort & formal honour guard",
    category: "pallbearers",
    width: 750,
    height: 1080,
    orientation: "portrait",
    objectPosition: "center 20%",
  },
  {
    id: "hero-procession-aso-oke",
    src: "/media/optimized/hero-fleet-03.webp",
    alt: "Pallbearers in burgundy Aso-Oke carrying white ceremonial casket with floral escort",
    caption: "Traditional Aso-Oke pallbearers carrying white casket with gold hardware",
    category: "pallbearers",
    width: 750,
    height: 818,
    orientation: "square",
    objectPosition: "center 25%",
  },
];

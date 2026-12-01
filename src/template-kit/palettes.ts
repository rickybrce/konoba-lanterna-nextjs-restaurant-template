// Color palettes for the demo color picker. Values are RGB channels ("r g b")
// so Tailwind opacity modifiers work (e.g. bg-brand/10).
export type Palette = {
  brand: string;
  accent: string;
  onBrand?: string;
  onAccent?: string;
};

export function paletteVars(palette: Palette): Record<string, string> {
  return {
    "--color-brand": palette.brand,
    "--color-accent": palette.accent,
    "--color-on-brand": palette.onBrand ?? "255 255 255",
    "--color-on-accent": palette.onAccent ?? "255 255 255",
  };
}

// General business template: accent is a light tint used on dark sections
export const generalPalettes: Palette[] = [
  { brand: "79 70 229", accent: "165 180 252", onAccent: "30 27 75" }, // indigo
  { brand: "37 99 235", accent: "147 197 253", onAccent: "23 37 84" }, // blue
  { brand: "5 150 105", accent: "110 231 183", onAccent: "6 78 59" }, // emerald
  { brand: "234 88 12", accent: "253 186 116", onAccent: "67 20 7" }, // orange
  { brand: "23 23 23", accent: "250 204 21", onAccent: "23 23 23" }, // black & yellow
];

// Hair salon: brand for light backgrounds, accent is a light tint for dark backgrounds
export const hairSalonPalettes: Palette[] = [
  { brand: "168 102 90", accent: "232 190 178", onAccent: "28 25 23" }, // rose
  { brand: "154 119 69", accent: "222 196 148", onAccent: "28 25 23" }, // champagne
  { brand: "102 120 92", accent: "196 210 186", onAccent: "28 25 23" }, // sage
  { brand: "138 74 108", accent: "222 176 200", onAccent: "28 25 23" }, // plum
  { brand: "23 23 23", accent: "214 211 209", onAccent: "28 25 23" }, // noir
];

// Car service: bright brand colors on dark backgrounds
export const carServicePalettes: Palette[] = [
  { brand: "220 38 38", accent: "248 113 113" }, // red
  { brand: "250 204 21", accent: "253 224 71", onBrand: "10 10 10", onAccent: "10 10 10" }, // yellow
  { brand: "37 99 235", accent: "96 165 250" }, // blue
  { brand: "234 88 12", accent: "251 146 60" }, // orange
  { brand: "22 163 74", accent: "74 222 128", onBrand: "10 10 10", onAccent: "10 10 10" }, // green
];

// Apartments: calm, coastal tones on a light sand background
export const apartmentsPalettes: Palette[] = [
  { brand: "14 116 144", accent: "103 232 249", onAccent: "8 47 73" }, // adriatic
  { brand: "180 83 42", accent: "253 186 116", onAccent: "67 20 7" }, // terracotta
  { brand: "30 58 95", accent: "147 197 253", onAccent: "23 37 84" }, // navy
  { brand: "92 107 52", accent: "217 249 157", onAccent: "26 46 5" }, // olive
  { brand: "109 91 208", accent: "196 181 253", onAccent: "46 16 101" }, // lavender
];

// Construction: bold safety colors with dark sections
export const constructionPalettes: Palette[] = [
  { brand: "250 204 21", accent: "253 224 71", onBrand: "23 23 23", onAccent: "23 23 23" }, // safety yellow
  { brand: "234 88 12", accent: "253 186 116", onAccent: "67 20 7" }, // orange
  { brand: "29 78 216", accent: "147 197 253", onAccent: "23 37 84" }, // blue
  { brand: "21 128 61", accent: "134 239 172", onAccent: "5 46 22" }, // green
  { brand: "185 28 28", accent: "252 165 165", onAccent: "69 10 10" }, // red
];

// Restaurant: dark, warm page, so brand is a light tone that reads on dark
export const restaurantPalettes: Palette[] = [
  { brand: "212 172 98", accent: "236 216 170", onBrand: "24 19 15", onAccent: "24 19 15" }, // gold
  { brand: "222 125 86", accent: "246 196 170", onBrand: "24 19 15", onAccent: "24 19 15" }, // terracotta
  { brand: "176 184 104", accent: "220 226 170", onBrand: "24 19 15", onAccent: "24 19 15" }, // olive
  { brand: "204 92 112", accent: "240 180 190", onBrand: "24 19 15", onAccent: "24 19 15" }, // wine
  { brand: "104 180 190", accent: "180 226 230", onBrand: "24 19 15", onAccent: "24 19 15" }, // sea
];

// Beauty salon: soft pastels on a light, airy background
export const beautyPalettes: Palette[] = [
  { brand: "184 110 112", accent: "246 220 214", onAccent: "70 32 34" }, // blush
  { brand: "132 104 176", accent: "228 218 246", onAccent: "48 32 76" }, // lavender
  { brand: "104 134 110", accent: "216 232 218", onAccent: "30 52 36" }, // sage
  { brand: "164 124 92", accent: "242 228 212", onAccent: "62 42 26" }, // nude
  { brand: "158 86 128", accent: "244 214 232", onAccent: "64 26 48" }, // mauve
];

// Dental clinic: calm, clinical blues and greens on white
export const dentalPalettes: Palette[] = [
  { brand: "2 132 199", accent: "186 230 253", onAccent: "12 74 110" }, // sky
  { brand: "13 148 136", accent: "153 246 228", onAccent: "19 78 74" }, // teal
  { brand: "79 70 229", accent: "199 210 254", onAccent: "49 46 129" }, // indigo
  { brand: "22 163 74", accent: "187 247 208", onAccent: "20 83 45" }, // mint
  { brand: "30 64 175", accent: "191 219 254", onAccent: "30 58 138" }, // navy
];

// Fitness: neon colors on a dark page
export const fitnessPalettes: Palette[] = [
  { brand: "163 230 53", accent: "217 249 157", onBrand: "10 10 10", onAccent: "10 10 10" }, // lime
  { brand: "249 115 22", accent: "254 215 170", onBrand: "10 10 10", onAccent: "10 10 10" }, // orange
  { brand: "239 68 68", accent: "254 202 202", onAccent: "10 10 10" }, // red
  { brand: "34 211 238", accent: "165 243 252", onBrand: "8 47 73", onAccent: "8 47 73" }, // cyan
  { brand: "217 70 239", accent: "245 208 254", onAccent: "74 4 78" }, // magenta
];

// Tours: bright summer colors, brand readable as text on white
export const toursPalettes: Palette[] = [
  { brand: "8 145 178", accent: "250 204 21", onAccent: "66 32 6" }, // turquoise & sun
  { brand: "37 99 235", accent: "253 186 116", onAccent: "67 20 7" }, // ocean & coral
  { brand: "225 29 72", accent: "254 240 138", onAccent: "66 32 6" }, // coral & lemon
  { brand: "5 150 105", accent: "253 224 71", onAccent: "66 32 6" }, // island green
  { brand: "124 58 237", accent: "252 211 77", onAccent: "66 32 6" }, // sunset violet
];

// Winery: deep wine tones with warm gold on parchment
export const wineryPalettes: Palette[] = [
  { brand: "128 24 48", accent: "232 196 140", onAccent: "45 20 10" }, // bordeaux
  { brand: "88 28 135", accent: "233 213 180", onAccent: "45 20 10" }, // plum
  { brand: "77 92 45", accent: "225 214 160", onAccent: "38 44 18" }, // olive grove
  { brand: "120 72 32", accent: "240 215 170", onAccent: "45 25 10" }, // oak
  { brand: "30 41 59", accent: "214 180 120", onAccent: "30 25 15" }, // ink
];

// Accounting: smiren, pouzdan izgled; accent je svijetla nijansa za tamne pozadine
export const accountingPalettes: Palette[] = [
  { brand: "30 64 175", accent: "147 197 253", onAccent: "23 37 84" }, // navy
  { brand: "15 118 110", accent: "153 246 228", onAccent: "19 78 74" }, // teal
  { brand: "21 128 61", accent: "187 247 208", onAccent: "20 83 45" }, // green
  { brand: "136 19 55", accent: "253 164 175", onAccent: "76 5 25" }, // bordo
  { brand: "41 37 36", accent: "214 211 209", onAccent: "28 25 23" }, // graphite
];

// AI / SaaS startup: vivid brand on a dark page, accent is a bright highlight
export const saasPalettes: Palette[] = [
  { brand: "139 92 246", accent: "34 211 238", onAccent: "8 47 73" }, // violet & cyan
  { brand: "59 130 246", accent: "167 139 250", onAccent: "30 27 75" }, // blue & lilac
  { brand: "16 185 129", accent: "190 242 100", onAccent: "26 46 5" }, // emerald & lime
  { brand: "236 72 153", accent: "251 191 36", onAccent: "66 32 6" }, // pink & amber
  { brand: "249 115 22", accent: "253 224 71", onAccent: "66 32 6" }, // orange & yellow
];

// Real estate: warm, premium tones on white
export const realEstatePalettes: Palette[] = [
  { brand: "15 76 92", accent: "212 175 120", onAccent: "40 28 10" }, // petrol & sand
  { brand: "30 41 59", accent: "201 162 106", onAccent: "40 28 10" }, // slate & gold
  { brand: "154 52 18", accent: "253 186 116", onAccent: "67 20 7" }, // terracotta
  { brand: "22 101 52", accent: "190 242 160", onAccent: "20 83 45" }, // olive green
  { brand: "67 56 202", accent: "199 210 254", onAccent: "30 27 75" }, // indigo
];

// Law firm: deep, serious colours with a gold accent for dark sections
export const lawFirmPalettes: Palette[] = [
  { brand: "23 37 84", accent: "202 168 106", onAccent: "30 22 8" }, // navy & gold
  { brand: "69 10 10", accent: "214 180 130", onAccent: "40 25 10" }, // oxblood
  { brand: "20 60 50", accent: "200 180 120", onAccent: "30 30 10" }, // forest
  { brand: "28 25 23", accent: "214 200 170", onAccent: "28 25 23" }, // black & ivory
  { brand: "55 48 107", accent: "196 181 253", onAccent: "30 20 70" }, // aubergine
];

// Café & bakery: warm, cosy colours on cream
export const cafeBakeryPalettes: Palette[] = [
  { brand: "146 64 14", accent: "253 230 138", onAccent: "66 32 6" }, // caramel
  { brand: "159 18 57", accent: "254 205 211", onAccent: "76 5 25" }, // raspberry
  { brand: "63 98 18", accent: "217 249 157", onAccent: "26 46 5" }, // pistachio
  { brand: "30 58 138", accent: "191 219 254", onAccent: "23 37 84" }, // blueberry
  { brand: "68 64 60", accent: "231 229 228", onAccent: "28 25 23" }, // espresso
];

// Yoga studio: soft, earthy, calm tones
export const yogaPalettes: Palette[] = [
  { brand: "101 115 86", accent: "222 228 208", onAccent: "38 44 28" }, // sage
  { brand: "163 98 74", accent: "240 214 200", onAccent: "70 36 24" }, // clay
  { brand: "108 92 150", accent: "226 220 244", onAccent: "48 36 80" }, // lavender
  { brand: "52 106 116", accent: "204 230 232", onAccent: "20 52 58" }, // lagoon
  { brand: "140 112 60", accent: "238 226 196", onAccent: "60 46 20" }, // ochre
];

// Veterinary clinic: friendly, playful colours on white
export const veterinaryPalettes: Palette[] = [
  { brand: "13 148 136", accent: "253 224 71", onAccent: "66 32 6" }, // teal & sun
  { brand: "37 99 235", accent: "251 146 60", onAccent: "67 20 7" }, // blue & orange
  { brand: "219 39 119", accent: "253 230 138", onAccent: "66 32 6" }, // pink & yellow
  { brand: "22 163 74", accent: "186 230 253", onAccent: "12 74 110" }, // green & sky
  { brand: "124 58 237", accent: "254 215 170", onAccent: "67 20 7" }, // purple & peach
];

// Photographer: dark gallery page, brand is a light tone readable on black
export const photographerPalettes: Palette[] = [
  { brand: "250 250 249", accent: "251 191 36", onBrand: "12 10 9", onAccent: "12 10 9" }, // white & amber
  { brand: "253 186 116", accent: "254 215 170", onBrand: "12 10 9", onAccent: "12 10 9" }, // peach
  { brand: "134 239 172", accent: "187 247 208", onBrand: "12 10 9", onAccent: "12 10 9" }, // mint
  { brand: "147 197 253", accent: "191 219 254", onBrand: "12 10 9", onAccent: "12 10 9" }, // sky
  { brand: "248 113 113", accent: "254 202 202", onBrand: "12 10 9", onAccent: "12 10 9" }, // red
];

// Plumber & electrician: strong, high-contrast trade colours
export const homeServicesPalettes: Palette[] = [
  { brand: "37 99 235", accent: "250 204 21", onAccent: "30 30 10" }, // blue & yellow
  { brand: "234 88 12", accent: "254 215 170", onAccent: "67 20 7" }, // orange
  { brand: "220 38 38", accent: "254 202 202", onAccent: "69 10 10" }, // red
  { brand: "21 128 61", accent: "190 242 100", onAccent: "26 46 5" }, // green
  { brand: "15 23 42", accent: "250 204 21", onAccent: "30 30 10" }, // black & yellow
];

// Interior design: refined neutrals
export const interiorPalettes: Palette[] = [
  { brand: "120 94 70", accent: "232 220 204", onAccent: "50 38 26" }, // walnut
  { brand: "60 60 56", accent: "228 226 220", onAccent: "30 30 28" }, // charcoal
  { brand: "112 120 92", accent: "224 228 210", onAccent: "44 48 34" }, // olive
  { brand: "150 84 70", accent: "240 216 206", onAccent: "70 34 26" }, // rust
  { brand: "52 76 100", accent: "214 224 234", onAccent: "24 36 50" }, // dusk blue
];

// Physiotherapy: fresh, energetic but medical
export const physioPalettes: Palette[] = [
  { brand: "5 150 105", accent: "167 243 208", onAccent: "6 78 59" }, // emerald
  { brand: "2 132 199", accent: "186 230 253", onAccent: "12 74 110" }, // sky
  { brand: "234 88 12", accent: "254 215 170", onAccent: "67 20 7" }, // energy orange
  { brand: "79 70 229", accent: "199 210 254", onAccent: "49 46 129" }, // indigo
  { brand: "15 118 110", accent: "204 251 241", onAccent: "19 78 74" }, // deep teal
];

// Cleaning service: clean, fresh colours
export const cleaningPalettes: Palette[] = [
  { brand: "8 145 178", accent: "207 250 254", onAccent: "22 78 99" }, // aqua
  { brand: "22 163 74", accent: "220 252 231", onAccent: "20 83 45" }, // fresh green
  { brand: "37 99 235", accent: "219 234 254", onAccent: "30 58 138" }, // blue
  { brand: "147 51 234", accent: "243 232 255", onAccent: "88 28 135" }, // lilac
  { brand: "225 29 72", accent: "255 228 230", onAccent: "136 19 55" }, // coral
];

// Wedding planner: romantic, soft tones
export const weddingPalettes: Palette[] = [
  { brand: "176 120 110", accent: "244 226 220", onAccent: "80 46 40" }, // dusty rose
  { brand: "150 128 86", accent: "240 232 210", onAccent: "70 58 30" }, // champagne gold
  { brand: "112 128 112", accent: "224 232 222", onAccent: "44 54 44" }, // eucalyptus
  { brand: "96 104 140", accent: "224 228 242", onAccent: "40 44 70" }, // dusty blue
  { brand: "130 90 130", accent: "238 222 238", onAccent: "64 36 64" }, // mauve
];

// Kindergarten: cheerful, warm colours
export const kindergartenPalettes: Palette[] = [
  { brand: "234 98 68", accent: "255 222 150", onAccent: "92 52 6" }, // coral & sunshine
  { brand: "22 150 110", accent: "254 226 156", onAccent: "84 56 8" }, // meadow
  { brand: "59 118 230", accent: "255 214 120", onAccent: "84 52 6" }, // sky
  { brand: "139 82 226", accent: "252 210 232", onAccent: "112 26 90" }, // lilac
  { brand: "14 150 150", accent: "255 212 180", onAccent: "120 50 18" }, // lagoon
];

// Pet grooming: playful, bubbly
export const petGroomingPalettes: Palette[] = [
  { brand: "236 72 153", accent: "207 250 254", onAccent: "21 94 117" }, // bubblegum
  { brand: "14 165 233", accent: "254 240 138", onAccent: "113 63 18" }, // splash
  { brand: "124 58 237", accent: "254 215 170", onAccent: "124 45 18" }, // grape
  { brand: "16 185 129", accent: "252 231 243", onAccent: "131 24 67" }, // mint
  { brand: "249 115 22", accent: "224 242 254", onAccent: "12 74 110" }, // tangerine
];

// Roofing & HVAC: strong, high-contrast contractor colours
export const roofingPalettes: Palette[] = [
  { brand: "220 38 38", accent: "250 204 21", onAccent: "28 25 23" }, // red & yellow
  { brand: "234 88 12", accent: "56 189 248", onAccent: "12 30 50" }, // orange & ice
  { brand: "37 99 235", accent: "251 146 60", onAccent: "50 20 6" }, // blue & ember
  { brand: "21 128 61", accent: "250 204 21", onAccent: "28 25 23" }, // green
  { brand: "30 41 59", accent: "250 204 21", onAccent: "28 25 23" }, // slate
];

// Landscaping: natural greens and earth tones
export const landscapingPalettes: Palette[] = [
  { brand: "52 120 66", accent: "222 236 196", onAccent: "30 60 30" }, // fern
  { brand: "101 120 40", accent: "236 232 196", onAccent: "60 64 20" }, // olive grove
  { brand: "28 100 96", accent: "214 236 226", onAccent: "16 56 52" }, // pine
  { brand: "150 90 50", accent: "240 224 200", onAccent: "80 46 20" }, // terracotta
  { brand: "70 90 120", accent: "222 230 236", onAccent: "36 46 62" }, // slate stone
];

// Moving company: dependable, energetic
export const movingPalettes: Palette[] = [
  { brand: "249 115 22", accent: "30 58 138", onAccent: "255 255 255" }, // orange & navy
  { brand: "37 99 235", accent: "250 204 21", onAccent: "30 27 16" }, // blue & yellow
  { brand: "5 150 105", accent: "15 23 42", onAccent: "255 255 255" }, // green & ink
  { brand: "220 38 38", accent: "31 41 55", onAccent: "255 255 255" }, // red & charcoal
  { brand: "124 58 237", accent: "253 224 71", onAccent: "40 30 10" }, // violet
];

// Driving school: road-sign colours
export const drivingPalettes: Palette[] = [
  { brand: "22 163 74", accent: "250 204 21", onAccent: "24 24 27" }, // green light
  { brand: "37 99 235", accent: "250 204 21", onAccent: "24 24 27" }, // motorway blue
  { brand: "220 38 38", accent: "254 243 199", onAccent: "69 26 3" }, // stop red
  { brand: "234 88 12", accent: "224 242 254", onAccent: "12 74 110" }, // traffic cone
  { brand: "24 24 27", accent: "250 204 21", onAccent: "24 24 27" }, // asphalt
];

// Tutoring: bright, focused
export const tutoringPalettes: Palette[] = [
  { brand: "79 70 229", accent: "253 230 138", onAccent: "92 56 6" }, // indigo & yellow
  { brand: "8 145 178", accent: "254 205 211", onAccent: "136 19 55" }, // cyan
  { brand: "22 163 74", accent: "254 240 138", onAccent: "113 63 18" }, // green
  { brand: "219 39 119", accent: "207 250 254", onAccent: "22 78 99" }, // pink
  { brand: "234 88 12", accent: "219 234 254", onAccent: "30 58 138" }, // orange
];

// Barbershop: dark with a metallic accent
export const barbershopPalettes: Palette[] = [
  { brand: "201 162 92", accent: "201 162 92", onBrand: "20 18 16", onAccent: "20 18 16" }, // brass
  { brand: "190 50 50", accent: "190 50 50", onAccent: "255 255 255" }, // barber red
  { brand: "120 160 180", accent: "120 160 180", onBrand: "15 20 25", onAccent: "15 20 25" }, // steel blue
  { brand: "180 120 80", accent: "180 120 80", onBrand: "20 14 10", onAccent: "20 14 10" }, // copper
  { brand: "230 230 225", accent: "230 230 225", onBrand: "20 20 20", onAccent: "20 20 20" }, // chrome
];

// Nail salon: soft, glossy tones
export const nailSalonPalettes: Palette[] = [
  { brand: "200 90 120", accent: "252 228 236", onAccent: "110 30 60" }, // rose gloss
  { brand: "150 80 160", accent: "243 230 248", onAccent: "80 30 90" }, // orchid
  { brand: "190 110 80", accent: "250 232 222", onAccent: "100 50 30" }, // nude
  { brand: "60 120 130", accent: "222 240 240", onAccent: "26 64 70" }, // sage teal
  { brand: "170 40 60", accent: "250 226 228", onAccent: "100 20 30" }, // cherry
];

// AI automation agency: dark with neon accents
export const aiAgencyPalettes: Palette[] = [
  { brand: "132 204 22", accent: "132 204 22", onBrand: "10 14 4", onAccent: "10 14 4" }, // acid lime
  { brand: "139 92 246", accent: "139 92 246", onAccent: "255 255 255" }, // violet
  { brand: "34 211 238", accent: "34 211 238", onBrand: "4 20 26", onAccent: "4 20 26" }, // cyan
  { brand: "251 113 133", accent: "251 113 133", onBrand: "40 6 12", onAccent: "40 6 12" }, // coral
  { brand: "250 204 21", accent: "250 204 21", onBrand: "30 24 4", onAccent: "30 24 4" }, // amber
];

// Mobile app landing page: vivid gradients (brand + accent form the gradient)
export const mobileAppPalettes: Palette[] = [
  { brand: "99 102 241", accent: "236 72 153", onAccent: "255 255 255" }, // indigo → pink
  { brand: "14 165 233", accent: "16 185 129", onAccent: "255 255 255" }, // sky → emerald
  { brand: "249 115 22", accent: "225 29 72", onAccent: "255 255 255" }, // sunset
  { brand: "124 58 237", accent: "6 182 212", onAccent: "255 255 255" }, // violet → cyan
  { brand: "17 24 39", accent: "99 102 241", onAccent: "255 255 255" }, // midnight
];

// Coming soon / waitlist: soft glow on dark
export const comingSoonPalettes: Palette[] = [
  { brand: "251 146 60", accent: "253 186 116", onBrand: "40 16 4", onAccent: "40 16 4" }, // ember
  { brand: "167 139 250", accent: "196 181 253", onBrand: "24 12 50", onAccent: "24 12 50" }, // lavender
  { brand: "45 212 191", accent: "153 246 228", onBrand: "4 30 26", onAccent: "4 30 26" }, // aqua
  { brand: "244 114 182", accent: "251 207 232", onBrand: "50 6 28", onAccent: "50 6 28" }, // blush
  { brand: "250 250 249", accent: "214 211 209", onBrand: "20 20 20", onAccent: "20 20 20" }, // mono
];

// Coach / consultant: calm, premium
export const coachPalettes: Palette[] = [
  { brand: "180 90 60", accent: "246 226 212", onAccent: "90 40 20" }, // terracotta
  { brand: "40 80 70", accent: "224 236 228", onAccent: "20 44 38" }, // forest
  { brand: "60 60 110", accent: "228 228 244", onAccent: "30 30 64" }, // ink blue
  { brand: "150 110 60", accent: "242 232 212", onAccent: "76 54 24" }, // ochre
  { brand: "130 60 90", accent: "244 224 232", onAccent: "70 26 46" }, // plum
];

// Online course: modern, energetic
export const coursePalettes: Palette[] = [
  { brand: "99 70 240", accent: "196 247 120", onAccent: "30 50 4" }, // violet & lime
  { brand: "236 72 96", accent: "255 224 130", onAccent: "90 56 4" }, // watermelon
  { brand: "14 116 210", accent: "167 243 208", onAccent: "6 78 59" }, // ocean
  { brand: "234 150 8", accent: "254 243 199", onBrand: "28 25 23", onAccent: "120 53 15" }, // amber
  { brand: "13 148 136", accent: "254 215 170", onAccent: "124 45 18" }, // teal & peach
];

// Podcast: bold, high contrast
export const podcastPalettes: Palette[] = [
  { brand: "255 90 54", accent: "255 90 54", onAccent: "255 255 255" }, // signal orange
  { brand: "190 242 100", accent: "190 242 100", onBrand: "20 30 6", onAccent: "20 30 6" }, // lime
  { brand: "96 165 250", accent: "96 165 250", onBrand: "6 20 40", onAccent: "6 20 40" }, // radio blue
  { brand: "244 63 94", accent: "244 63 94", onAccent: "255 255 255" }, // on-air red
  { brand: "250 204 21", accent: "250 204 21", onBrand: "30 24 4", onAccent: "30 24 4" }, // yellow
];

// Link in bio: soft creator tones
export const linkInBioPalettes: Palette[] = [
  { brand: "40 40 40", accent: "236 228 216", onAccent: "40 40 40" }, // ink on cream
  { brand: "190 90 70", accent: "248 228 218", onAccent: "100 40 28" }, // clay
  { brand: "70 110 90", accent: "226 236 226", onAccent: "30 56 44" }, // sage
  { brand: "90 80 170", accent: "232 230 250", onAccent: "44 38 100" }, // periwinkle
  { brand: "200 70 130", accent: "250 226 238", onAccent: "110 24 66" }, // pink
];

export type BranchId = "kemang" | "bsd" | "menteng";

export interface RestaurantLocation {
  id: BranchId;
  name: string;
  neighborhood: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  vibe: string;
  seatingCapacity: number;
  features: string[];
  popularFor: string[];
  halalCertified: boolean;
}

export type MenuCategory = "mains" | "shareables" | "coffee" | "desserts";

export interface MenuItem {
  id: string;
  name: string;
  indonesianSubtitle: string;
  category: MenuCategory;
  priceIdr: number;
  description: string;
  allergens: string[];
  dietary: string[];
  spiceLevel: "none" | "mild" | "medium" | "fiery";
  availableAt: BranchId[];
  prepMinutes: number;
  signature?: boolean;
}

export interface AvailabilitySlot {
  time: string;
  zone: "Indoor AC" | "Garden Terrace" | "Private Dining";
  tablesLeft: number;
  maxPartySize: number;
}

export interface ReservationRecord {
  bookingCode: string;
  branchId: BranchId;
  branchName: string;
  date: string;
  time: string;
  partySize: number;
  zone: string;
  guestName: string;
  guestPhone: string;
  notes?: string;
  status: "confirmed";
  createdAt: string;
}

export const LOCATIONS: RestaurantLocation[] = [
  {
    id: "kemang",
    name: "Nusantarenz Kemang",
    neighborhood: "Kemang Raya",
    city: "South Jakarta",
    address: "Jl. Kemang Raya No. 48, Bangka, Mampang Prapatan, Jakarta Selatan 12730",
    hours: "Daily, 10:00 – 22:30 WIB",
    phone: "+62 21 719-4820",
    vibe: "Open-air teakwood courtyard with slow-bar archipelago coffee counter",
    seatingCapacity: 84,
    features: [
      "Outdoor Garden Terrace",
      "Single-Origin Pour-Over Bar",
      "Private Batik Dining Room (14 pax)",
      "Valet Parking & Prayer Room (Mushola)",
    ],
    popularFor: ["Weekend Brunch", "Family Gatherings", "Client Dinners"],
    halalCertified: true,
  },
  {
    id: "bsd",
    name: "Nusantarenz BSD Breeze",
    neighborhood: "The Breeze BSD City",
    city: "Tangerang Selatan",
    address: "The Breeze BSD City Unit L-18, Jl. Grand Boulevard, Cisauk, Tangerang 15345",
    hours: "Daily, 10:00 – 22:00 WIB",
    phone: "+62 21 5038-9912",
    vibe: "Lakeside veranda dining with breezy pergola seating and family-friendly layout",
    seatingCapacity: 110,
    features: [
      "Lakeside Pergola Terrace",
      "Kid-Friendly Menu & High Chairs",
      "EV Charging Access Nearby",
      "Prayer Room (Mushola) & Step-Free Access",
    ],
    popularFor: ["Sunday Family Lunch", "Remote Work Coffee", "Group Celebrations"],
    halalCertified: true,
  },
  {
    id: "menteng",
    name: "Nusantarenz Menteng",
    neighborhood: "Menteng",
    city: "Central Jakarta",
    address: "Jl. Teuku Umar No. 21, Gondangdia, Menteng, Jakarta Pusat 10350",
    hours: "Mon–Sun, 11:00 – 23:00 WIB",
    phone: "+62 21 314-7705",
    vibe: "Restored 1930s colonial pavilion tailored for intimate tasting dinners",
    seatingCapacity: 62,
    features: [
      "2 Private Executive Suites",
      "Acoustic Heritage Salon",
      "Chef's Spice Pairing Counter",
      "Dedicated Valet & Prayer Room (Mushola)",
    ],
    popularFor: ["Executive Hosting", "Anniversary Dinners", "Diplomatic Lunches"],
    halalCertified: true,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "rendang-short-rib",
    name: "Slow-Braised Beef Rendang Short Rib",
    indonesianSubtitle: "Rendang Iga Sapi 8-Jam",
    category: "mains",
    priceIdr: 185000,
    description:
      "Australian short rib caramelized for 8 hours in toasted coconut, lemongrass, galangal, and West Sumatran kerisik, served with steamed pandan rice.",
    allergens: [],
    dietary: ["halal", "gluten-free", "signature"],
    spiceLevel: "medium",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 18,
    signature: true,
  },
  {
    id: "ayam-taliwang-bakar",
    name: "Charcoal-Grilled Taliwang Chicken",
    indonesianSubtitle: "Ayam Bakar Taliwang Lombok",
    category: "mains",
    priceIdr: 135000,
    description:
      "Half free-range kampung chicken basted in smoky Lombok chili-shallot glaze, paired with plecing kangkung and lime sambal.",
    allergens: ["shellfish"],
    dietary: ["halal", "gluten-free", "spicy"],
    spiceLevel: "fiery",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 22,
    signature: true,
  },
  {
    id: "gurame-pesmol",
    name: "Crispy Javanese Gourami in Turmeric Broth",
    indonesianSubtitle: "Gurame Pesmol Sunda",
    category: "mains",
    priceIdr: 168000,
    description:
      "Whole butterfly-filleted gourami fried crisp and bathed in aromatic candlenut, turmeric, pickled cucumber, and bird's-eye chili.",
    allergens: ["fish", "tree-nuts"],
    dietary: ["halal", "gluten-free"],
    spiceLevel: "mild",
    availableAt: ["kemang", "bsd"],
    prepMinutes: 20,
  },
  {
    id: "nasi-campur-nusantarenz",
    name: "Nusantarenz Heritage Mixed Rice Platter",
    indonesianSubtitle: "Nasi Campur Nusantara",
    category: "mains",
    priceIdr: 148000,
    description:
      "Fragrant turmeric rice surrounded by beef empal, grilled chicken satay, crispy tempeh orek, urap greens, and three house sambals.",
    allergens: ["peanuts", "soy"],
    dietary: ["halal", "signature"],
    spiceLevel: "medium",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 15,
    signature: true,
  },
  {
    id: "tempeh-miso-bowl",
    name: "Smoked Tempeh & Jackfruit Rendang Bowl",
    indonesianSubtitle: "Nasi Gudeg Nangka & Tempe Bakar",
    category: "mains",
    priceIdr: 112000,
    description:
      "Plant-based slow-simmered young jackfruit in coconut spice, glazed organic tempeh, toasted sesame greens, and red cargo rice.",
    allergens: ["soy", "sesame"],
    dietary: ["halal", "vegan", "vegetarian", "dairy-free"],
    spiceLevel: "mild",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 14,
  },
  {
    id: "sate-maranggi",
    name: "Purwakarta Spiced Beef Skewers",
    indonesianSubtitle: "Sate Maranggi & Sambal Tomat",
    category: "shareables",
    priceIdr: 118000,
    description:
      "6 charcoal-seared tenderloin skewers marinated in coriander, palm sugar, and tamarind, served with fresh green tomato relish.",
    allergens: ["soy"],
    dietary: ["halal", "dairy-free"],
    spiceLevel: "mild",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 15,
  },
  {
    id: "gado-gado-menteng",
    name: "Heirloom Gado-Gado with Cashew-Peanut Sauce",
    indonesianSubtitle: "Gado-Gado Siram Menteng",
    category: "shareables",
    priceIdr: 89000,
    description:
      "Blanched highland vegetables, organic tofu, crispy emping crackers, and warm mortar-ground peanut-cashew dressing.",
    allergens: ["peanuts", "tree-nuts", "soy"],
    dietary: ["halal", "vegetarian", "vegan"],
    spiceLevel: "mild",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 12,
  },
  {
    id: "perkedel-jagung",
    name: "Crispy Manado Sweetcorn & Scallion Fritters",
    indonesianSubtitle: "Bakwan Jagung Manado",
    category: "shareables",
    priceIdr: 68000,
    description:
      "Golden hand-chopped sweetcorn fritters with kaffir lime leaf and dabu-dabu fresh salsa on the side.",
    allergens: ["gluten"],
    dietary: ["halal", "vegetarian", "vegan", "dairy-free"],
    spiceLevel: "mild",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 10,
  },
  {
    id: "kopi-susu-gula-aren",
    name: "Nusantarenz Aren Palm Sugar Iced Latte",
    indonesianSubtitle: "Es Kopi Susu Gula Aren",
    category: "coffee",
    priceIdr: 48000,
    description:
      "Double-shot Flores Bajawa espresso layered with smoky organic West Java palm sugar and velvety fresh milk (oat milk available).",
    allergens: ["dairy"],
    dietary: ["halal", "vegetarian", "signature"],
    spiceLevel: "none",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 5,
    signature: true,
  },
  {
    id: "gayo-v60-pour-over",
    name: "Aceh Gayo Single-Origin Pour Over",
    indonesianSubtitle: "Manual Brew V60 Gayo Wine",
    category: "coffee",
    priceIdr: 56000,
    description:
      "Hand-brewed washed-process Arabica from Takengon highlands with tasting notes of dark cherry, cacao nib, and warm spice.",
    allergens: [],
    dietary: ["halal", "vegan", "vegetarian", "gluten-free", "dairy-free"],
    spiceLevel: "none",
    availableAt: ["kemang", "menteng"],
    prepMinutes: 6,
  },
  {
    id: "wedang-uwuh-tonic",
    name: "Spiced Ginger & Sappanwood Citrus Cooler",
    indonesianSubtitle: "Wedang Uwuh Sparkling Tonic",
    category: "coffee",
    priceIdr: 46000,
    description:
      "Zero-proof botanical infusion of roasted ginger, clove, cinnamon, and ruby sappanwood topped with calamansi fizz.",
    allergens: [],
    dietary: ["halal", "vegan", "vegetarian", "gluten-free", "dairy-free"],
    spiceLevel: "none",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 5,
  },
  {
    id: "klepon-tres-leches",
    name: "Pandan Klepon Tres Leches Cake",
    indonesianSubtitle: "Kue Klepon Gula Merah",
    category: "desserts",
    priceIdr: 74000,
    description:
      "Airy fresh-pressed pandan sponge soaked in coconut-condensed milk, crowned with molten palm sugar glaze and toasted coconut.",
    allergens: ["dairy", "gluten", "eggs"],
    dietary: ["halal", "vegetarian", "signature"],
    spiceLevel: "none",
    availableAt: ["kemang", "bsd", "menteng"],
    prepMinutes: 7,
  },
];

const DEFAULT_SLOTS_BY_BRANCH: Record<BranchId, AvailabilitySlot[]> = {
  kemang: [
    { time: "11:30", zone: "Indoor AC", tablesLeft: 5, maxPartySize: 8 },
    { time: "13:00", zone: "Garden Terrace", tablesLeft: 4, maxPartySize: 6 },
    { time: "18:00", zone: "Garden Terrace", tablesLeft: 3, maxPartySize: 8 },
    { time: "19:30", zone: "Indoor AC", tablesLeft: 2, maxPartySize: 6 },
    { time: "20:30", zone: "Private Dining", tablesLeft: 1, maxPartySize: 14 },
  ],
  bsd: [
    { time: "11:30", zone: "Indoor AC", tablesLeft: 7, maxPartySize: 10 },
    { time: "13:00", zone: "Garden Terrace", tablesLeft: 6, maxPartySize: 8 },
    { time: "18:00", zone: "Garden Terrace", tablesLeft: 5, maxPartySize: 10 },
    { time: "19:30", zone: "Indoor AC", tablesLeft: 4, maxPartySize: 8 },
    { time: "20:30", zone: "Indoor AC", tablesLeft: 6, maxPartySize: 8 },
  ],
  menteng: [
    { time: "11:30", zone: "Indoor AC", tablesLeft: 3, maxPartySize: 6 },
    { time: "13:00", zone: "Private Dining", tablesLeft: 2, maxPartySize: 10 },
    { time: "18:30", zone: "Indoor AC", tablesLeft: 2, maxPartySize: 6 },
    { time: "19:30", zone: "Private Dining", tablesLeft: 1, maxPartySize: 12 },
    { time: "21:00", zone: "Indoor AC", tablesLeft: 4, maxPartySize: 6 },
  ],
};

const reservationStore = new Map<string, ReservationRecord>();

export function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function resolveBranchId(input?: string): BranchId | undefined {
  if (!input) return undefined;
  const normalized = input.trim().toLowerCase();
  if (normalized === "kemang" || normalized.includes("kemang")) return "kemang";
  if (normalized === "bsd" || normalized.includes("breeze") || normalized.includes("tangerang")) return "bsd";
  if (normalized === "menteng" || normalized.includes("teuku umar") || normalized.includes("central")) return "menteng";
  return undefined;
}

export function listLocations(params?: { city?: string }) {
  const cityQuery = params?.city?.trim().toLowerCase();
  const filtered = cityQuery
    ? LOCATIONS.filter(
        (loc) =>
          loc.city.toLowerCase().includes(cityQuery) ||
          loc.neighborhood.toLowerCase().includes(cityQuery) ||
          loc.id.includes(cityQuery)
      )
    : LOCATIONS;

  return {
    brand: "Nusantarenz Kitchen & Coffee",
    totalBranches: filtered.length,
    locations: filtered,
  };
}

export function getLocation(params: { branchId: string }) {
  const resolved = resolveBranchId(params.branchId);
  const location = resolved ? LOCATIONS.find((loc) => loc.id === resolved) : undefined;
  if (!location) {
    return {
      found: false,
      error: `Unknown branch "${params.branchId}". Available branches: kemang, bsd, menteng.`,
    };
  }
  const branchMenuCount = MENU_ITEMS.filter((item) => item.availableAt.includes(location.id)).length;
  return {
    found: true,
    location,
    menuItemCount: branchMenuCount,
  };
}

export function getMenu(params?: {
  branchId?: string;
  category?: MenuCategory | "all";
  dietary?: string;
  excludeAllergens?: string[];
  maxPriceIdr?: number;
  search?: string;
}) {
  const resolvedBranch = params?.branchId ? resolveBranchId(params.branchId) : undefined;
  const category = params?.category && params.category !== "all" ? params.category : undefined;
  const dietary = params?.dietary?.trim().toLowerCase();
  const excluded = (params?.excludeAllergens ?? []).map((a) => a.trim().toLowerCase());
  const search = params?.search?.trim().toLowerCase();

  const items = MENU_ITEMS.filter((item) => {
    if (resolvedBranch && !item.availableAt.includes(resolvedBranch)) return false;
    if (category && item.category !== category) return false;
    if (dietary && !item.dietary.some((d) => d.toLowerCase() === dietary)) return false;
    if (excluded.length > 0 && item.allergens.some((a) => excluded.includes(a.toLowerCase()))) return false;
    if (params?.maxPriceIdr !== undefined && item.priceIdr > params.maxPriceIdr) return false;
    if (
      search &&
      !item.name.toLowerCase().includes(search) &&
      !item.indonesianSubtitle.toLowerCase().includes(search) &&
      !item.description.toLowerCase().includes(search)
    ) {
      return false;
    }
    return true;
  }).map((item) => ({
    ...item,
    priceFormatted: formatIdr(item.priceIdr),
  }));

  return {
    branchFilter: resolvedBranch ?? "all",
    excludedAllergens: excluded,
    totalMatches: items.length,
    items,
  };
}

export function checkAvailability(params: {
  branchId: string;
  date?: string;
  partySize?: number;
  zone?: string;
}) {
  const resolved = resolveBranchId(params.branchId);
  if (!resolved) {
    return {
      found: false,
      error: `Unknown branch "${params.branchId}". Please choose kemang, bsd, or menteng.`,
    };
  }
  const location = LOCATIONS.find((l) => l.id === resolved)!;
  const targetDate = params.date?.trim() || new Date().toISOString().slice(0, 10);
  if (!isValidDate(targetDate)) {
    return { found: false, error: "Date must be a valid calendar date in YYYY-MM-DD format." };
  }
  const partySize = Math.max(1, Math.min(20, params.partySize ?? 2));
  const zoneFilter = params.zone?.trim().toLowerCase();

  const slots = DEFAULT_SLOTS_BY_BRANCH[resolved]
    .map((slot) => {
      const bookedCount = Array.from(reservationStore.values()).filter(
        (r) =>
          r.branchId === resolved &&
          r.date === targetDate &&
          r.time === slot.time &&
          r.zone === slot.zone
      ).length;
      const tablesLeft = Math.max(0, slot.tablesLeft - bookedCount);
      return {
        ...slot,
        tablesLeft,
        suitableForParty: tablesLeft > 0 && partySize <= slot.maxPartySize,
      };
    })
    .filter((slot) => {
      if (zoneFilter && !slot.zone.toLowerCase().includes(zoneFilter)) return false;
      return true;
    });

  return {
    found: true,
    branchId: resolved,
    branchName: location.name,
    date: targetDate,
    partySize,
    availableSlots: slots.filter((s) => s.suitableForParty),
    allSlots: slots,
  };
}

function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-()]/g, "");
}

function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

export function reserveTable(params: {
  branchId: string;
  date?: string;
  time: string;
  partySize: number;
  guestName: string;
  guestPhone: string;
  zone?: string;
  notes?: string;
}):
  | { ok: true; reservation: ReservationRecord; duplicatePrevented?: boolean }
  | { ok: false; error: string } {
  const resolved = resolveBranchId(params.branchId);
  if (!resolved) {
    return {
      ok: false,
      error: `Unknown branch "${params.branchId}". Available branches: kemang, bsd, menteng.`,
    };
  }
  const location = LOCATIONS.find((l) => l.id === resolved)!;
  const date = params.date?.trim() || new Date().toISOString().slice(0, 10);
  if (!isValidDate(date)) {
    return { ok: false, error: "Date must be a valid calendar date in YYYY-MM-DD format." };
  }
  const partySize = Math.max(1, Math.min(20, Number(params.partySize) || 2));
  const guestName = params.guestName?.trim();
  const guestPhone = params.guestPhone?.trim();

  if (!guestName || !guestPhone) {
    return {
      ok: false,
      error: "Both guestName and guestPhone are required to confirm a table reservation.",
    };
  }

  const normalizedPhone = normalizePhone(guestPhone);
  for (const existing of reservationStore.values()) {
    if (
      existing.branchId === resolved &&
      existing.date === date &&
      existing.time === params.time &&
      normalizePhone(existing.guestPhone) === normalizedPhone
    ) {
      return {
        ok: true,
        reservation: existing,
        duplicatePrevented: true,
      };
    }
  }

  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(params.time)) {
    return { ok: false, error: "Choose a valid time in HH:MM format." };
  }
  const branchSlots = DEFAULT_SLOTS_BY_BRANCH[resolved];
  const matchedSlot = branchSlots.find(
    (slot) =>
      slot.time === params.time &&
      (!params.zone || slot.zone.toLowerCase().includes(params.zone.trim().toLowerCase())) &&
      partySize <= slot.maxPartySize
  );
  if (!matchedSlot) {
    return { ok: false, error: "No table is available for that time, party size, and seating preference. Check availability and choose another slot." };
  }
  const bookedCount = Array.from(reservationStore.values()).filter(
    (existing) =>
      existing.branchId === resolved &&
      existing.date === date &&
      existing.time === matchedSlot.time &&
      existing.zone === matchedSlot.zone
  ).length;
  if (bookedCount >= matchedSlot.tablesLeft) {
    return { ok: false, error: "That time has just filled. Check availability and choose another slot." };
  }

  const chosenZone = matchedSlot.zone;
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const bookingCode = `NRZ-${resolved.toUpperCase()}-${suffix}`;

  const reservation: ReservationRecord = {
    bookingCode,
    branchId: resolved,
    branchName: location.name,
    date,
    time: params.time,
    partySize,
    zone: chosenZone,
    guestName,
    guestPhone,
    notes: params.notes?.trim() || undefined,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  reservationStore.set(bookingCode, reservation);

  return {
    ok: true,
    reservation,
  };
}

export const MCP_TOOLS = [
  {
    name: "list_locations",
    description:
      "List all Nusantarenz Kitchen & Coffee branches across Jakarta & Tangerang Selatan, optionally filtered by city or neighborhood.",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "Optional city or neighborhood filter (e.g., 'South Jakarta', 'BSD', 'Menteng').",
        },
      },
    },
  },
  {
    name: "get_location",
    description:
      "Get full details for a specific Nusantarenz branch including address, opening hours, seating capacity, facilities, and menu item count.",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      required: ["branchId"],
      properties: {
        branchId: {
          type: "string",
          description: "Branch identifier: 'kemang', 'bsd', or 'menteng'.",
        },
      },
    },
  },
  {
    name: "get_menu",
    description:
      "Search and filter the Nusantarenz menu by branch, category, dietary preference, excluded allergens, price ceiling, or keyword.",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      properties: {
        branchId: {
          type: "string",
          description: "Optional branch filter: 'kemang', 'bsd', or 'menteng'.",
        },
        category: {
          type: "string",
          enum: ["all", "mains", "shareables", "coffee", "desserts"],
          description: "Optional menu category.",
        },
        dietary: {
          type: "string",
          description: "Optional dietary tag such as 'vegan', 'vegetarian', 'gluten-free', 'spicy', 'signature', 'halal'.",
        },
        excludeAllergens: {
          type: "array",
          items: { type: "string" },
          description: "Allergens to exclude, e.g. ['peanuts', 'shellfish', 'dairy', 'gluten', 'soy'].",
        },
        maxPriceIdr: {
          type: "number",
          description: "Optional maximum item price in IDR (e.g. 150000).",
        },
        search: {
          type: "string",
          description: "Optional keyword search across English and Indonesian dish names.",
        },
      },
    },
  },
  {
    name: "check_availability",
    description:
      "Check available dining time slots and seating zones (Indoor AC, Garden Terrace, Private Dining) for a branch, date, and party size.",
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object",
      required: ["branchId"],
      properties: {
        branchId: {
          type: "string",
          description: "Branch identifier: 'kemang', 'bsd', or 'menteng'.",
        },
        date: {
          type: "string",
          description: "Target date in YYYY-MM-DD format (defaults to today).",
        },
        partySize: {
          type: "number",
          description: "Number of guests (defaults to 2).",
        },
        zone: {
          type: "string",
          description: "Optional seating preference: 'Indoor AC', 'Garden Terrace', or 'Private Dining'.",
        },
      },
    },
  },
  {
    name: "reserve_table",
    description:
      "Book a table reservation at a Nusantarenz branch. Requires explicit user confirmation in AI Connect before execution.",
    annotations: { readOnlyHint: false, destructiveHint: false },
    inputSchema: {
      type: "object",
      required: ["branchId", "time", "partySize", "guestName", "guestPhone"],
      properties: {
        branchId: {
          type: "string",
          description: "Branch identifier: 'kemang', 'bsd', or 'menteng'.",
        },
        date: {
          type: "string",
          description: "Reservation date in YYYY-MM-DD format (defaults to today).",
        },
        time: {
          type: "string",
          description: "Time slot in HH:MM format (e.g., '19:30').",
        },
        partySize: {
          type: "number",
          description: "Number of guests.",
        },
        guestName: {
          type: "string",
          description: "Full name for the reservation.",
        },
        guestPhone: {
          type: "string",
          description: "WhatsApp or phone number for booking confirmation.",
        },
        zone: {
          type: "string",
          description: "Optional seating zone: 'Indoor AC', 'Garden Terrace', or 'Private Dining'.",
        },
        notes: {
          type: "string",
          description: "Optional dietary notes, high-chair request, or occasion.",
        },
      },
    },
  },
] as const;

export function executeRestaurantTool(name: string, rawArgs: Record<string, unknown> = {}) {
  if (!rawArgs || typeof rawArgs !== "object" || Array.isArray(rawArgs)) {
    throw new TypeError("Tool arguments must be a JSON object.");
  }

  const stringFields: Record<string, string[]> = {
    list_locations: ["city"],
    get_location: ["branchId"],
    get_menu: ["branchId", "category", "dietary", "search"],
    check_availability: ["branchId", "date", "zone"],
    reserve_table: ["branchId", "date", "time", "guestName", "guestPhone", "zone", "notes"],
  };
  if (!stringFields[name]) throw new Error(`Unknown tool: ${name}`);
  for (const field of stringFields[name]) {
    if (rawArgs[field] !== undefined && typeof rawArgs[field] !== "string") {
      throw new TypeError(`${field} must be a string.`);
    }
  }
  if (name === "get_menu") {
    const validCategories = ["all", "mains", "shareables", "coffee", "desserts"];
    if (rawArgs.category !== undefined && !validCategories.includes(String(rawArgs.category))) {
      throw new TypeError("category must be all, mains, shareables, coffee, or desserts.");
    }
    if (rawArgs.excludeAllergens !== undefined &&
      (!Array.isArray(rawArgs.excludeAllergens) || rawArgs.excludeAllergens.some((value) => typeof value !== "string"))) {
      throw new TypeError("excludeAllergens must be an array of strings.");
    }
    if (rawArgs.maxPriceIdr !== undefined &&
      (typeof rawArgs.maxPriceIdr !== "number" || !Number.isFinite(rawArgs.maxPriceIdr) || rawArgs.maxPriceIdr < 0)) {
      throw new TypeError("maxPriceIdr must be a non-negative number.");
    }
    if (typeof rawArgs.branchId === "string" && !resolveBranchId(rawArgs.branchId)) {
      throw new TypeError("Choose Kemang, BSD Breeze, or Menteng.");
    }
  }
  if (["check_availability", "reserve_table"].includes(name) &&
    rawArgs.partySize !== undefined &&
    (typeof rawArgs.partySize !== "number" || !Number.isInteger(rawArgs.partySize) || rawArgs.partySize < 1 || rawArgs.partySize > 20)) {
    throw new TypeError("partySize must be a whole number from 1 to 20.");
  }

  switch (name) {
    case "list_locations":
      return listLocations({
        city: typeof rawArgs.city === "string" ? rawArgs.city : undefined,
      });
    case "get_location":
      return getLocation({
        branchId: typeof rawArgs.branchId === "string" ? rawArgs.branchId : "",
      });
    case "get_menu":
      return getMenu({
        branchId: typeof rawArgs.branchId === "string" ? rawArgs.branchId : undefined,
        category:
          typeof rawArgs.category === "string"
            ? (rawArgs.category as MenuCategory | "all")
            : undefined,
        dietary: typeof rawArgs.dietary === "string" ? rawArgs.dietary : undefined,
        excludeAllergens: Array.isArray(rawArgs.excludeAllergens)
          ? rawArgs.excludeAllergens.filter((v): v is string => typeof v === "string")
          : undefined,
        maxPriceIdr: typeof rawArgs.maxPriceIdr === "number" ? rawArgs.maxPriceIdr : undefined,
        search: typeof rawArgs.search === "string" ? rawArgs.search : undefined,
      });
    case "check_availability":
      return checkAvailability({
        branchId: typeof rawArgs.branchId === "string" ? rawArgs.branchId : "",
        date: typeof rawArgs.date === "string" ? rawArgs.date : undefined,
        partySize: typeof rawArgs.partySize === "number" ? rawArgs.partySize : undefined,
        zone: typeof rawArgs.zone === "string" ? rawArgs.zone : undefined,
      });
    case "reserve_table":
      return reserveTable({
        branchId: typeof rawArgs.branchId === "string" ? rawArgs.branchId : "",
        date: typeof rawArgs.date === "string" ? rawArgs.date : undefined,
        time: typeof rawArgs.time === "string" ? rawArgs.time : "19:30",
        partySize: typeof rawArgs.partySize === "number" ? rawArgs.partySize : 2,
        guestName: typeof rawArgs.guestName === "string" ? rawArgs.guestName : "",
        guestPhone: typeof rawArgs.guestPhone === "string" ? rawArgs.guestPhone : "",
        zone: typeof rawArgs.zone === "string" ? rawArgs.zone : undefined,
        notes: typeof rawArgs.notes === "string" ? rawArgs.notes : undefined,
      });
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";

export const areas = [
  "Kabulonga",
  "Ibex Hill",
  "Woodlands",
  "Roma",
  "Chalala",
  "Meanwood",
] as const;

export const currentMonth = "2026-11";

export const landlord = {
  name: "Mrs Banda",
  bank: "Stanbic Bank",
  accountHint: "sample account",
};

export type Purpose = "rent" | "sale";
export type PropertyType = "House" | "Flat" | "Townhouse" | "Stand";

export type Property = {
  id: string;
  purpose: Purpose;
  title: string;
  area: string;
  address: string;
  type: PropertyType;
  beds: number | null;
  baths: number | null;
  price: number;
  size: string;
  wallFence: boolean;
  domesticQuarters: boolean;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  featured: boolean;
  ref: string;
  portfolio: boolean;
};

export const properties: Property[] = [
  {
    id: "ibex-hill-house",
    purpose: "rent",
    title: "Four-bedroom house",
    area: "Ibex Hill",
    address: "Plot 42, Ibex Hill, Lusaka",
    type: "House",
    beds: 4,
    baths: 3,
    price: 18500,
    size: "Family house on a walled stand",
    wallFence: true,
    domesticQuarters: true,
    description:
      "A four-bedroom house behind a stone-clad wall and a metal gate, with palms along the front. Domestic quarters and a lock-up garage. Currently let, and managed for the owner.",
    image: "/photos/freedom-ave.jpg",
    imageAlt: "House behind a stone-clad wall and a brown gate, with palm trees",
    imagePosition: "center 32%",
    featured: true,
    ref: "CP-1042",
    portfolio: true,
  },
  {
    id: "kabulonga-townhouse",
    purpose: "rent",
    title: "Three-bedroom townhouse",
    area: "Kabulonga",
    address: "12 Kabulonga Close, Lusaka",
    type: "Townhouse",
    beds: 3,
    baths: 2,
    price: 12000,
    size: "Townhouse",
    wallFence: true,
    domesticQuarters: true,
    description:
      "A three-bedroom townhouse on a walled stand in Kabulonga, with a small garden and domestic quarters. Let to a long-standing tenant.",
    image: "/photos/two-fenced.jpg",
    imageAlt: "Walled houses along a residential street",
    imagePosition: "center 28%",
    featured: true,
    ref: "CP-1048",
    portfolio: true,
  },
  {
    id: "roma-flat",
    purpose: "rent",
    title: "Two-bedroom flat",
    area: "Roma",
    address: "Flat 3, Roma Park, Lusaka",
    type: "Flat",
    beds: 2,
    baths: 1,
    price: 7500,
    size: "78 m²",
    wallFence: true,
    domesticQuarters: false,
    description:
      "A two-bedroom flat in a small two-storey block in Roma, with covered parking. Vacant from November and available to let.",
    image: "/photos/white-two-storey.jpg",
    imageAlt: "Two-storey white block behind a boundary wall",
    imagePosition: "center 22%",
    featured: false,
    ref: "CP-1102",
    portfolio: true,
  },
  {
    id: "woodlands-house",
    purpose: "sale",
    title: "Four-bedroom house",
    area: "Woodlands",
    address: "Woodlands, Lusaka",
    type: "House",
    beds: 4,
    baths: 3,
    price: 2850000,
    size: "Walled stand",
    wallFence: true,
    domesticQuarters: true,
    description:
      "A four-bedroom family house on a walled stand in Woodlands. Precast boundary wall, domestic quarters, and a double garage.",
    image: "/photos/corner-house.jpg",
    imageAlt: "House with a grey roof behind a tall precast wall",
    imagePosition: "center 28%",
    featured: true,
    ref: "CP-2201",
    portfolio: false,
  },
  {
    id: "chalala-rent",
    purpose: "rent",
    title: "Three-bedroom house",
    area: "Chalala",
    address: "Chalala, Lusaka",
    type: "House",
    beds: 3,
    baths: 2,
    price: 8500,
    size: "Family house",
    wallFence: true,
    domesticQuarters: true,
    description:
      "A three-bedroom house in Chalala with a green metal roof, set behind a block wall. Domestic quarters and a carport.",
    image: "/photos/green-roof.jpg",
    imageAlt: "House with a green metal roof behind a block wall",
    imagePosition: "center 30%",
    featured: false,
    ref: "CP-1114",
    portfolio: false,
  },
  {
    id: "meanwood-townhouse",
    purpose: "rent",
    title: "Three-bedroom townhouse",
    area: "Meanwood",
    address: "Meanwood, Lusaka",
    type: "Townhouse",
    beds: 3,
    baths: 2,
    price: 11000,
    size: "Townhouse",
    wallFence: true,
    domesticQuarters: true,
    description:
      "A three-bedroom townhouse in Meanwood on a walled stand, close to the shops. Small garden and domestic quarters.",
    image: "/photos/chandamali.jpg",
    imageAlt: "Walled homes and a gate along a tree-lined road",
    imagePosition: "center 30%",
    featured: false,
    ref: "CP-1120",
    portfolio: false,
  },
  {
    id: "meanwood-stand",
    purpose: "sale",
    title: "Residential stand",
    area: "Meanwood",
    address: "Meanwood, Lusaka",
    type: "Stand",
    beds: null,
    baths: null,
    price: 1150000,
    size: "1,200 m²",
    wallFence: true,
    domesticQuarters: false,
    description:
      "A residential stand of about 1,200 m² in Meanwood. Wall fence to the road, with services nearby. Sample listing for this prototype.",
    image: "/photos/nationalist.jpg",
    imageAlt: "Precast boundary wall and trees along a road",
    imagePosition: "center 32%",
    featured: false,
    ref: "CP-2208",
    portfolio: false,
  },
  {
    id: "chalala-house",
    purpose: "sale",
    title: "Three-bedroom house",
    area: "Chalala",
    address: "Chalala, Lusaka",
    type: "House",
    beds: 3,
    baths: 2,
    price: 1650000,
    size: "Walled stand",
    wallFence: true,
    domesticQuarters: true,
    description:
      "A three-bedroom house in Chalala with a block wall, brick gate pillars, and a lock-up garage. Domestic quarters at the back.",
    image: "/photos/fenced-kuomboka.jpg",
    imageAlt: "House with a metal roof, a block wall, and a gate between brick pillars",
    imagePosition: "center 35%",
    featured: false,
    ref: "CP-2214",
    portfolio: false,
  },
  {
    id: "kabulonga-house",
    purpose: "sale",
    title: "Four-bedroom house",
    area: "Kabulonga",
    address: "Kabulonga, Lusaka",
    type: "House",
    beds: 4,
    baths: 3,
    price: 3750000,
    size: "Family house",
    wallFence: true,
    domesticQuarters: true,
    description:
      "A four-bedroom family house in Kabulonga behind a brick wall, with palms in the garden and domestic quarters.",
    image: "/photos/mansion.jpg",
    imageAlt: "House with a green roof behind a brick wall and palm trees",
    imagePosition: "center 30%",
    featured: false,
    ref: "CP-2230",
    portfolio: false,
  },
];

export const portfolioOrder = ["ibex-hill-house", "kabulonga-townhouse", "roma-flat"];

export type Tenancy = {
  propertyId: string;
  status: "Occupied" | "Vacant";
  tenant: string | null;
  leaseEnd: string | null;
  previousTenant?: string;
  movedOut?: string;
};

export const tenancies: Tenancy[] = [
  {
    propertyId: "ibex-hill-house",
    status: "Occupied",
    tenant: "T. Phiri",
    leaseEnd: "2027-08-31",
  },
  {
    propertyId: "kabulonga-townhouse",
    status: "Occupied",
    tenant: "C. Mulenga",
    leaseEnd: "2027-04-30",
  },
  {
    propertyId: "roma-flat",
    status: "Vacant",
    tenant: null,
    leaseEnd: null,
    previousTenant: "L. Zulu",
    movedOut: "2026-10-31",
  },
];

export type MaintenanceItem = {
  id: string;
  propertyId: string;
  title: string;
  detail: string;
  status: "Open" | "Closed";
  reported: string;
  cost?: number;
};

export const maintenance: MaintenanceItem[] = [
  {
    id: "m-gate",
    propertyId: "ibex-hill-house",
    title: "Gate motor does not close fully",
    detail: "Reported by the tenant. Waiting on a quote before any money is spent.",
    status: "Open",
    reported: "2026-11-02",
  },
  {
    id: "m-geyser",
    propertyId: "kabulonga-townhouse",
    title: "Geyser replacement",
    detail: "Approved on 28 October and paid to the plumber on 3 November.",
    status: "Closed",
    reported: "2026-10-28",
    cost: 2150,
  },
  {
    id: "m-paint",
    propertyId: "roma-flat",
    title: "Lounge paint",
    detail: "Quote of ZMW 900 is waiting for your approval. Nothing has been deducted.",
    status: "Open",
    reported: "2026-11-01",
    cost: 900,
  },
];

type RentCharge = {
  date: string;
  propertyId: string;
  tenant: string;
  amount: number;
  method: "Bank transfer" | "Airtel Money" | "MTN MoMo";
};

const rentCharges: RentCharge[] = [
  { date: "2026-09-01", propertyId: "kabulonga-townhouse", tenant: "C. Mulenga", amount: 12000, method: "Airtel Money" },
  { date: "2026-09-01", propertyId: "roma-flat", tenant: "L. Zulu", amount: 7500, method: "MTN MoMo" },
  { date: "2026-09-02", propertyId: "ibex-hill-house", tenant: "T. Phiri", amount: 18500, method: "Bank transfer" },
  { date: "2026-10-01", propertyId: "kabulonga-townhouse", tenant: "C. Mulenga", amount: 12000, method: "Airtel Money" },
  { date: "2026-10-01", propertyId: "roma-flat", tenant: "L. Zulu", amount: 7500, method: "Bank transfer" },
  { date: "2026-10-02", propertyId: "ibex-hill-house", tenant: "T. Phiri", amount: 18500, method: "Bank transfer" },
  { date: "2026-11-01", propertyId: "kabulonga-townhouse", tenant: "C. Mulenga", amount: 12000, method: "Airtel Money" },
  { date: "2026-11-02", propertyId: "ibex-hill-house", tenant: "T. Phiri", amount: 18500, method: "Bank transfer" },
];

const repairPosts = [
  {
    date: "2026-11-03",
    propertyId: "kabulonga-townhouse",
    amount: 2150,
    description: "Geyser replacement, plumber",
    approved: "2026-10-28",
  },
];

const payoutDates: Record<string, string> = {
  "2026-09": "2026-09-04",
  "2026-10": "2026-10-05",
  "2026-11": "2026-11-04",
};

export type TransactionKind = "rent" | "commission" | "repair" | "payout";

export type Transaction = {
  id: string;
  date: string;
  propertyId: string | null;
  tenant: string | null;
  description: string;
  method: string | null;
  kind: TransactionKind;
  moneyIn: number;
  moneyOut: number;
  balance: number;
};

function commissionOn(rent: number): number {
  return Math.round(rent * site.commissionRate);
}

function buildTransactions(): Transaction[] {
  const rows: Transaction[] = [];
  let sequence = 1;

  const push = (row: Omit<Transaction, "id" | "balance">) => {
    rows.push({ ...row, id: `t${sequence++}`, balance: 0 });
  };

  for (const charge of rentCharges) {
    push({
      date: charge.date,
      propertyId: charge.propertyId,
      tenant: charge.tenant,
      description: `Rent, ${charge.tenant}`,
      method: charge.method,
      kind: "rent",
      moneyIn: charge.amount,
      moneyOut: 0,
    });
    push({
      date: charge.date,
      propertyId: charge.propertyId,
      tenant: null,
      description: `Management commission (${site.commissionLabel})`,
      method: null,
      kind: "commission",
      moneyIn: 0,
      moneyOut: commissionOn(charge.amount),
    });
  }

  for (const repair of repairPosts) {
    push({
      date: repair.date,
      propertyId: repair.propertyId,
      tenant: null,
      description: repair.description,
      method: "Bank transfer",
      kind: "repair",
      moneyIn: 0,
      moneyOut: repair.amount,
    });
  }

  for (const month of Object.keys(payoutDates)) {
    const net = rows
      .filter((row) => row.date.startsWith(month))
      .reduce((sum, row) => sum + row.moneyIn - row.moneyOut, 0);
    push({
      date: payoutDates[month],
      propertyId: null,
      tenant: null,
      description: `Transfer to ${landlord.name}'s bank`,
      method: "Bank transfer",
      kind: "payout",
      moneyIn: 0,
      moneyOut: net,
    });
  }

  const kindRank: Record<TransactionKind, number> = {
    rent: 0,
    commission: 1,
    repair: 2,
    payout: 3,
  };

  rows.sort(
    (a, b) =>
      a.date.localeCompare(b.date) || kindRank[a.kind] - kindRank[b.kind] || a.id.localeCompare(b.id),
  );

  let balance = 0;
  for (const row of rows) {
    balance += row.moneyIn - row.moneyOut;
    row.balance = balance;
  }

  return rows;
}

export const transactions: Transaction[] = buildTransactions();

export type StatementLine = {
  id: string;
  date: string;
  description: string;
  method: string | null;
  moneyIn: number;
  moneyOut: number;
};

export type StatementProperty = {
  propertyId: string;
  rent: number;
  commission: number;
  repairs: number;
  net: number;
  note: string;
  lines: StatementLine[];
};

export type Statement = {
  month: string;
  label: string;
  openingBalance: number;
  rentIn: number;
  commission: number;
  repairs: number;
  netTransferred: number;
  transferDate: string;
  properties: StatementProperty[];
};

const monthLabels: Record<string, string> = {
  "2026-09": "September 2026",
  "2026-10": "October 2026",
  "2026-11": "November 2026",
};

function noteFor(propertyId: string, month: string, lines: Transaction[]): string {
  const tenancy = tenancies.find((item) => item.propertyId === propertyId);
  const rent = lines.find((line) => line.kind === "rent");
  const repair = lines.find((line) => line.kind === "repair");
  const repairSource = repairPosts.find(
    (item) => item.propertyId === propertyId && item.date.startsWith(month),
  );

  if (rent && repair && repairSource) {
    return `Rent received on ${formatDate(rent.date)} from ${rent.tenant} by ${rent.method}. Geyser replacement approved on ${formatDate(repairSource.approved)} and paid on ${formatDate(repair.date)}.`;
  }

  if (rent) {
    return `Rent received on ${formatDate(rent.date)} from ${rent.tenant} by ${rent.method}.`;
  }

  if (tenancy?.status === "Vacant" && tenancy.movedOut) {
    return `Vacant from 1 November 2026. ${tenancy.previousTenant} moved out on ${formatDate(tenancy.movedOut)}.`;
  }

  return "No movement on this property.";
}

function buildStatements(): Statement[] {
  return Object.keys(monthLabels).map((month) => {
    const monthRows = transactions.filter((row) => row.date.startsWith(month));
    const payout = monthRows.find((row) => row.kind === "payout");
    const propertyRows: StatementProperty[] = portfolioOrder.map((propertyId) => {
      const lines = monthRows.filter((row) => row.propertyId === propertyId);
      const rent = lines.filter((row) => row.kind === "rent").reduce((sum, row) => sum + row.moneyIn, 0);
      const commission = lines
        .filter((row) => row.kind === "commission")
        .reduce((sum, row) => sum + row.moneyOut, 0);
      const repairs = lines.filter((row) => row.kind === "repair").reduce((sum, row) => sum + row.moneyOut, 0);
      return {
        propertyId,
        rent,
        commission,
        repairs,
        net: rent - commission - repairs,
        note: noteFor(propertyId, month, lines),
        lines: lines.map((line) => ({
          id: line.id,
          date: line.date,
          description: line.description,
          method: line.method,
          moneyIn: line.moneyIn,
          moneyOut: line.moneyOut,
        })),
      };
    });

    return {
      month,
      label: monthLabels[month],
      openingBalance: 0,
      rentIn: monthRows.filter((row) => row.kind === "rent").reduce((sum, row) => sum + row.moneyIn, 0),
      commission: monthRows
        .filter((row) => row.kind === "commission")
        .reduce((sum, row) => sum + row.moneyOut, 0),
      repairs: monthRows.filter((row) => row.kind === "repair").reduce((sum, row) => sum + row.moneyOut, 0),
      netTransferred: payout?.moneyOut ?? 0,
      transferDate: payout?.date ?? payoutDates[month],
      properties: propertyRows,
    };
  });
}

export const statements: Statement[] = buildStatements();

export function getProperty(id: string): Property | undefined {
  return properties.find((property) => property.id === id);
}

export function portfolioProperties(): Property[] {
  return portfolioOrder.map((id) => getProperty(id)).filter((property): property is Property => Boolean(property));
}

export function getStatement(month = currentMonth): Statement {
  const statement = statements.find((item) => item.month === month);
  if (!statement) {
    throw new Error(`Missing statement ${month}`);
  }
  return statement;
}

export function getTenancy(propertyId: string): Tenancy | undefined {
  return tenancies.find((item) => item.propertyId === propertyId);
}

export function maintenanceFor(propertyId: string): MaintenanceItem[] {
  return maintenance.filter((item) => item.propertyId === propertyId);
}

export function openMaintenance(): MaintenanceItem[] {
  return maintenance.filter((item) => item.status === "Open");
}

export function lastRent(propertyId: string): Transaction | undefined {
  return transactions.filter((row) => row.propertyId === propertyId && row.kind === "rent").at(-1);
}

export function propertyTransactions(propertyId: string): Transaction[] {
  return transactions.filter((row) => row.propertyId === propertyId);
}

export const arrears = 0;

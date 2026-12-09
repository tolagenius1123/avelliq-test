import type { AdminUser } from "../types"

const at = (iso: string) => new Date(iso)

interface UserSeed extends Pick<
  AdminUser,
  "name" | "email" | "type" | "status" | "phone" | "location"
> {
  joined: string
}

const USER_SEEDS: UserSeed[] = [
  {
    name: "Sarah Mitchell",
    email: "sarah.mitchell@email.com",
    type: "client",
    status: "active",
    phone: "+1 (512) 555-0148",
    location: "Austin, Texas",
    joined: "2026-11-19T09:35:00-06:00",
  },
  {
    name: "David Miller",
    email: "david.miller@email.com",
    type: "client",
    status: "active",
    phone: "+1 (512) 555-0193",
    location: "Round Rock, Texas",
    joined: "2026-11-18T14:10:00-06:00",
  },
  {
    name: "Jessica Williams",
    email: "jessica.w@email.com",
    type: "professional",
    status: "active",
    phone: "+1 (737) 555-0124",
    location: "Austin, Texas",
    joined: "2026-11-17T11:20:00-06:00",
  },
  {
    name: "Michael Johnson",
    email: "michael.j@email.com",
    type: "client",
    status: "pending",
    phone: "+1 (512) 555-0177",
    location: "Pflugerville, Texas",
    joined: "2026-11-16T16:45:00-06:00",
  },
  {
    name: "Olivia Brown",
    email: "olivia.brown@email.com",
    type: "client",
    status: "active",
    phone: "+1 (512) 555-0162",
    location: "Austin, Texas",
    joined: "2026-11-15T08:05:00-06:00",
  },
  {
    name: "James Wilson",
    email: "james.wilson@email.com",
    type: "professional",
    status: "suspended",
    phone: "+1 (737) 555-0110",
    location: "Cedar Park, Texas",
    joined: "2026-11-14T13:30:00-06:00",
  },
  {
    name: "Emma Davis",
    email: "emma.davis@email.com",
    type: "professional",
    status: "active",
    phone: "+1 (512) 555-0185",
    location: "Georgetown, Texas",
    joined: "2026-11-13T10:50:00-06:00",
  },
  {
    name: "Daniel Anderson",
    email: "daniel.a@email.com",
    type: "client",
    status: "pending",
    phone: "+1 (512) 555-0139",
    location: "Austin, Texas",
    joined: "2026-11-12T17:15:00-06:00",
  },
  {
    name: "Grace Okafor",
    email: "grace.okafor@email.com",
    type: "professional",
    status: "active",
    phone: "+1 (737) 555-0156",
    location: "Austin, Texas",
    joined: "2026-10-28T09:00:00-05:00",
  },
  {
    name: "Liam Thompson",
    email: "liam.t@email.com",
    type: "client",
    status: "active",
    phone: "+1 (512) 555-0171",
    location: "Kyle, Texas",
    joined: "2026-10-21T12:40:00-05:00",
  },
  {
    name: "Ava Martinez",
    email: "ava.martinez@email.com",
    type: "client",
    status: "suspended",
    phone: "+1 (512) 555-0118",
    location: "Austin, Texas",
    joined: "2026-09-30T15:25:00-05:00",
  },
  {
    name: "Noah Garcia",
    email: "noah.garcia@email.com",
    type: "professional",
    status: "pending",
    phone: "+1 (737) 555-0199",
    location: "Leander, Texas",
    joined: "2026-09-12T10:10:00-05:00",
  },
]

const HOUR_MS = 3_600_000

function toUser(seed: UserSeed, index: number): AdminUser {
  const joinedAt = at(seed.joined)
  const hasBooking = seed.status === "active" && seed.type === "client"
  const isVerified = seed.status !== "pending"

  return {
    id: `user-${index + 1}`,
    accountId: `AVL-US-${15_750 - index}`,
    name: seed.name,
    email: seed.email,
    isEmailVerified: isVerified,
    phone: seed.phone,
    location: seed.location,
    type: seed.type,
    status: seed.status,
    joinedAt,
    lastActiveAt: new Date(joinedAt.getTime() + 49 * 60_000),
    bookings: hasBooking
      ? { upcoming: 1, completed: index % 3, totalSpent: (index % 3) * 180 }
      : { upcoming: 0, completed: 0, totalSpent: 0 },
    upcomingBooking: hasBooking
      ? { service: "Housekeeping service", startsAt: new Date(joinedAt.getTime() + 48 * HOUR_MS) }
      : null,
    activity: [
      ...(hasBooking
        ? [
            {
              id: "booking",
              kind: "booking" as const,
              label: "Booking confirmed",
              at: new Date(joinedAt.getTime() + 37 * 60_000),
            },
          ]
        : []),
      ...(isVerified
        ? [
            {
              id: "verified",
              kind: "verified" as const,
              label: "Email address verified",
              at: new Date(joinedAt.getTime() + 5 * 60_000),
            },
          ]
        : []),
      { id: "created", kind: "created" as const, label: "Account created", at: joinedAt },
    ],
  }
}

export const MOCK_USERS: AdminUser[] = USER_SEEDS.map(toUser)

export const USER_METRICS = {
  total: 15_750,
  active: 14_328,
  newThisMonth: 428,
  suspended: 86,
}

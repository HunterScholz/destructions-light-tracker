export type AttackPhase = {
    durationHours: number
    deathsPerHalfHour: number
    damagePerHalfHour: number
}

export type Location = {
    id: string
    name: string

    x: number
    y: number

    description: string

    travelHoursFromPrevious: number

    attackPhases: AttackPhase[]
}

export type LocationOverrides = {
    departureHour?: number | null
    additionalDamage?: number | null
}

export type TrackerSettings = {
    startingTimeMinutes: number
    locationOverrides: Record<string, LocationOverrides>
}
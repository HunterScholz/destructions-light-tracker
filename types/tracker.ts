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
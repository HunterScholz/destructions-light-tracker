export type Location = {
    id: string
    name: string

    x: number
    y: number

    description: string

    attackStartHour: number
    attackDurationHour: number

    deathsPerHalfHour: number
    damagePerHalfHour: number
}
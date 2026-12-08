import { ScheduledLocation } from "./schedule";

export type LocationStats = {
    totalDeaths: number,
    totalDamage: number
}

export function calculateLocationStats(location: ScheduledLocation, currentHour: number): LocationStats {
    const elapsedSinceArrival = Math.min(currentHour - location.arrivalHour, location.departureHour - location.arrivalHour)

    let totalDeaths = 0
    let totalDamage = 0
    let phaseStartHour = 0

    for(const phase of location.attackPhases){
        const phaseEndHour = phaseStartHour + phase.durationHours

        const activeHours = Math.max(0, Math.min(elapsedSinceArrival, phaseEndHour) - phaseStartHour)

        const halfHourIntervals = activeHours / 0.5

        totalDeaths += phase.deathsPerHalfHour * halfHourIntervals
        totalDamage += phase.damagePerHalfHour * halfHourIntervals

        phaseStartHour = phaseEndHour
    }

    if(currentHour >= location.departureHour) totalDamage += location.additionalDamage

    return {
        totalDeaths: Math.round(totalDeaths),
        totalDamage: Number(totalDamage.toFixed(2))
    }
}

export type AttackStatus = | "upcoming" | "attacking" | "completed"

export function getAttackStatus(location: ScheduledLocation, currentHour: number): AttackStatus {
    if(currentHour < location.arrivalHour) return "upcoming"
    if(currentHour < location.departureHour) return "attacking"
    return "completed"
}
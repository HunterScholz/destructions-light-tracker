import { Location, LocationOverrides } from "@/types/tracker";

export type ScheduledLocation = Location & {
    arrivalHour: number
    departureHour: number
    defaultDeparture: number
    totalAttackHours: number
    additionalDamage: number
}

export function calculateSchedule(locations: Location[], overrides: Record<string, LocationOverrides>): ScheduledLocation[] {
    let previousDeparture = 0

    return locations.map((location, index) => {
        const arrivalHour = (index === 0) ? 0 : previousDeparture + location.travelHoursFromPrevious
        const totalAttackHours = location.attackPhases.reduce((total, phase) => total + phase.durationHours, 0)

        const defaultDeparture = arrivalHour + totalAttackHours
        const departureOverride = overrides[location.id]?.departureHour

        const departureHour = (index === 0) ? 0 : 
            (departureOverride != null && 
            departureOverride >= arrivalHour && 
            departureOverride <= defaultDeparture) ? departureOverride : defaultDeparture

        previousDeparture = departureHour

        return {
            ...location,
            arrivalHour,
            departureHour,
            defaultDeparture,
            totalAttackHours,
            additionalDamage: overrides[location.id]?.additionalDamage ?? 0,
        }
    })
}

export function getDragonPosition(locations: ScheduledLocation[], currentHour: number){
    const attackingLocation = locations.find(location =>
        currentHour >= location.arrivalHour && 
        currentHour < location.departureHour)

    if(attackingLocation)
        return {
            x: attackingLocation.x,
            y: attackingLocation.y
        }

    const nextIndex = locations.findIndex(location =>
        currentHour < location.arrivalHour)

    if(nextIndex === -1){
        const lastLocation = locations[locations.length-1]

        return {
            x: lastLocation.x,
            y: lastLocation.y
        }
    }

    const nextLocation = locations[nextIndex]
    const previousLocation = locations[nextIndex-1]

    if(!previousLocation)
        return {
            x: nextLocation.x,
            y: nextLocation.y
        }

    const travelStart = previousLocation.departureHour
    const travelEnd = nextLocation.arrivalHour
    const travelProgress = (currentHour - travelStart) / (travelEnd - travelStart)

    const progress = Math.max(0, Math.min(1, travelProgress))

    return {
        x: previousLocation.x + (nextLocation.x - previousLocation.x) * progress,
        y: previousLocation.y + (nextLocation.y - previousLocation.y) * progress
    }
}
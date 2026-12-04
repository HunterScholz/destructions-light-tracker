import { Location } from "@/types/tracker";

export type ScheduledLocation = Location & {
    arrivalHour: number
    departureHour: number
    totalAttackHours: number
}

export function calculateSchedule(locations: Location[]): ScheduledLocation[] {
    let previousDeparture = 0

    return locations.map(location => {
        const arrivalHour = previousDeparture + location.travelHoursFromPrevious
        const totalAttackHours = location.attackPhases.reduce((total, phase) => total + phase.durationHours, 0)
        const departureHour = arrivalHour + totalAttackHours

        previousDeparture = departureHour

        return {
            ...location,
            arrivalHour,
            departureHour,
            totalAttackHours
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
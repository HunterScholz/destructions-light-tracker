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

// import { calculateSchedule } from "@/utils/schedule";
// const scheduledLocations = calculateSchedule(locations);
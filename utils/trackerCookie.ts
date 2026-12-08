import { TrackerSettings } from "@/types/tracker";

const COOKIE_NAME = "destructions-light-tracker"
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // a year

export type SavedTrackerState = {
    elapsedIntervals: number
    trackerSettings: TrackerSettings
}

export function saveTrackerState(state: SavedTrackerState){
    if(typeof document === "undefined") return

    const cookieValue = encodeURIComponent(JSON.stringify(state))

    document.cookie = `${COOKIE_NAME}=${cookieValue}; ` + `max-age=${COOKIE_MAX_AGE}; ` + 
        `path=/; ` + `SameSite=Lax` + (window.location.protocol === "https:" ? "; Secure" : "");
}

export function loadTrackerState(): SavedTrackerState | null {
    if(typeof document === "undefined") return null

    const cookie = document.cookie.split("; ").find((item)=>item.startsWith(`${COOKIE_NAME}=`))

    if(!cookie) return null

    try {
        const cookieValue = decodeURIComponent(cookie.substring(COOKIE_NAME.length+1))

        const parsed = JSON.parse(cookieValue)

        if( typeof parsed.elapsedIntervals !== "number" ||
            !Number.isFinite(parsed.elapsedIntervals) ||
            parsed.elapsedIntervals < 0 ||
            typeof parsed.trackerSettings?.startingTimeMinutes !== "number" ||
            !Number.isFinite(parsed.trackerSettings.startingTimeMinutes) ||
            typeof parsed.trackerSettings?.locationOverrides !== "object" ||
            parsed.trackerSettings.locationOverrides === null ||
            Array.isArray(parsed.trackerSettings.locationOverrides)
        ) return null

        return parsed as SavedTrackerState
    } catch {
        return null
    }
}

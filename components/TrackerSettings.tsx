'use client'

import { TrackerSettings as TrackerSettingsType } from "@/types/tracker"
import { ScheduledLocation } from "@/utils/schedule"
import { Typography } from "@mui/material"

type TrackerSettingsProps = {
    locations: ScheduledLocation[]
    settings: TrackerSettingsType
    onSettingsChange: (settings: TrackerSettingsType) => void
}

export default function TrackerSettingsPanel({locations, settings, onSettingsChange}: TrackerSettingsProps) {
    const editableLocations = locations.slice(0, -1)

    const updateLocation = (locationId: string, field: 'departureHour' | 'additionalDamage', value: string)=>{
        const overrides = settings.locationOverrides[locationId] ?? {}

        if(value === ''){
            const updatedOverrides = {...overrides}
            delete updatedOverrides[field]

            onSettingsChange({...settings, locationOverrides: {
                ...settings.locationOverrides, [locationId]: updatedOverrides
            }});
            return
        }

        const numberValue = Number(value)

        const location = locations.find((item)=> item.id === locationId)
        if(!location) return

        if(field === 'departureHour'){
            if(numberValue < location.arrivalHour || numberValue > location.defaultDeparture){
                const updatedOverrides = { ...overrides }
                delete updatedOverrides.departureHour

                onSettingsChange({...settings, locationOverrides: {
                    ...settings.locationOverrides,[locationId]: updatedOverrides
                }})
                return
            }
        }

        if(field === "additionalDamage" && numberValue < 0) return

        onSettingsChange({...settings, locationOverrides: {
            ...settings.locationOverrides, [locationId]: {...overrides,[field]: numberValue
        }}})
    }
    
    const formatHours = (hours: number) => Number(hours.toFixed(2)).toString();

    const formatClockTime = (minutes: number) => {
        const normalized = ((minutes % 1440) + 1440) % 1440
        const hours = Math.floor(normalized / 60)
        const mins = normalized % 60

        return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
    }

    const updateStartingTime = (value: string) => {
        if(value == '') return

        const [hours, minutes] = value.split(':').map(Number)

        onSettingsChange({...settings, startingTimeMinutes: hours * 60 + minutes})
    }

    return (
        <section className="tracker-settings">
            <Typography variant="h1">
                Tracker Settings
            </Typography>

            <div className="starting-time-setting">
                <label htmlFor="starting-time">
                    <Typography variant="quoteText">
                        Starting Time
                    </Typography>
                </label>
                <input
                    id="starting-time"
                    type="time"
                    value={formatClockTime(settings.startingTimeMinutes)}
                    onChange={(event) => updateStartingTime(event.target.value)}
                />
            </div>

            <div className="location-settings">
                {editableLocations.map((location, index) => {
                const overrides = settings.locationOverrides[location.id];

                return (
                    <div className="location-setting" key={location.id}>
                    <Typography variant="h4">
                        {location.name}
                    </Typography>

                    <div className="setting-field">
                        <label>
                        Departure Time
                        </label>

                        {index === 0 ? (
                        <input
                            type="number"
                            value="0"
                            disabled
                            readOnly
                        />
                        ) : (
                        <input
                            type="number"
                            min={location.arrivalHour}
                            max={location.defaultDeparture}
                            step="0.5"
                            placeholder={formatHours(location.defaultDeparture)}
                            value={overrides?.departureHour ?? ''}
                            onChange={(event) => updateLocation(
                                location.id,
                                'departureHour',
                                event.target.value
                            )}
                        />
                        )}
                        <span>
                            <Typography variant="quoteText">
                                Hours elapsed
                            </Typography>
                        </span>
                    </div>

                    <div className="setting-field">
                        <label>Additional Damage</label>
                        <input
                            type="number"
                            min="0"
                            step="1"
                            placeholder="0"
                            value={overrides?.additionalDamage ?? ''}
                            onChange={(event) => updateLocation(location.id, 'additionalDamage', event.target.value)}
                        />
                    </div>
                    </div>
                );})}
            </div>
        </section>
    );
}

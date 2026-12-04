'use client'

import { Typography, Paper } from "@mui/material"

import { ScheduledLocation } from "@/utils/schedule"
import { calculateLocationStats, getAttackStatus } from "@/utils/locationStats"

type LocationPanelProps = {
    location: ScheduledLocation | undefined
    currentHour: number
}

export default function LocationPanel({
    location,
    currentHour,
}: LocationPanelProps) {
    if(!location){
        return (
            <Paper className="location-panel">
                <Typography variant="h2">
                    Select a Location
                </Typography>

                <Typography variant="body1">
                    Click a town on the map to view its information
                </Typography>
            </Paper>
        )
    }

    const stats = calculateLocationStats(location, currentHour)
    const status = getAttackStatus(location, currentHour)

    return (
        <Paper className="location-panel">

            <Typography variant="h2">
                {location.name}
            </Typography>

            <Typography>
                {location.description
                    .split(/\n\s*\n/)
                    .map((paragraph, index) => (
                        <Typography
                            key={index}
                            variant="body2"
                            sx={{whiteSpace: 'normal', mb: 2}}
                        >
                            {paragraph.replace(/\s*\n\s*/g, ' ')}
                        </Typography>
                    ))
                }
            </Typography>

            <Typography variant="quoteText">
                Status: {status}
            </Typography>

            <div className="location-stat">
                <span>Arrival Time</span>
                <strong>{location.arrivalHour}</strong>
            </div>

            <div className="location-stat">
                <span>Departure Time</span>
                <strong>{location.departureHour}</strong>
            </div>

            <div className="location-stat">
                <span>Attack Duration</span>
                <strong>{location.totalAttackHours}</strong>
            </div>

            <div className="location-stat">
                <span>Total Deaths</span>
                <strong>{stats.totalDeaths}</strong>
            </div>

            <div className="location-stat">
                <span>Total Damage</span>
                <strong>{stats.totalDamage}</strong>
            </div>

        </Paper>
    )
}
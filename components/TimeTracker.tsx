'use client'

import { Button, Slider, Typography } from "@mui/material"

type TimeTrackerProps = {
    elapsedIntervals: number
    onTimeChange: (value: number) => void
    totalDeaths: number
    startingTimeMinutes: number
}

export default function TimeTracker({elapsedIntervals, onTimeChange, totalDeaths, startingTimeMinutes}: TimeTrackerProps){
    const elapsedHours = elapsedIntervals * 0.5
    // Starting Time 12:00 AM by default
    const startMinutes = startingTimeMinutes;
    const currentMinutes = startMinutes + elapsedIntervals * 30

    const hours = Math.floor(currentMinutes / 60) % 24
    const minutes = currentMinutes % 60
    const period = hours >= 12 ? 'PM' : 'AM'

    const displayHour = hours % 12 || 12
    const formattedTime = `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`

    const maxtime = 113

    return (
        <div className="time-tracker">

            <table className="time-stat-table">
                <tbody>
                    <tr>
                        <td>
                            <Typography variant="h2">
                                {formattedTime}
                            </Typography>
                        </td>

                        <td>
                            <Typography variant="h2">
                                {totalDeaths} Deaths
                            </Typography>
                        </td>

                        <td>
                            <Typography variant="h2">
                                {elapsedHours} Hours
                            </Typography>
                        </td>
                    </tr>
                </tbody>
            </table>


            <div className="time-controls">

                <Button
                    variant="contained"
                    disabled={elapsedIntervals === 0}
                    onClick={() =>
                        onTimeChange(elapsedIntervals - 1)
                    }
                >
                    Decrement Half Hour
                </Button>

                <Slider
                    min={0}
                    max={maxtime}
                    step={1}
                    value={elapsedIntervals}
                    onChange={(_, value) => onTimeChange(value as number)}
                />

                <Button
                    variant="contained"
                    disabled={elapsedIntervals === maxtime}
                    onClick={() => onTimeChange(elapsedIntervals + 1)}
                >
                    Increment Half Hour
                </Button>
                    
            </div>
        </div>
    )
}
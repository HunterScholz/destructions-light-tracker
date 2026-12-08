'use client'

import Image from "next/image"
import { getDragonPosition, ScheduledLocation } from "@/utils/schedule"
import { calculateLocationStats } from "@/utils/locationStats"
import { useState } from "react"

type MapViewProps = {
    locations: ScheduledLocation[]
    selectedLocation: string | null
    currentHour: number
    onSelectLocation: (id: string | null) => void
}

export default function MapView({locations, selectedLocation, currentHour, onSelectLocation,}: MapViewProps){
    const dragonPosition = getDragonPosition(locations, currentHour)

    const currentLocation = locations.find((location, index) =>{
        const isStart = index == 0 && currentHour == 0

        const isEnd = index == locations.length-1 && currentHour >= location.arrivalHour

        const isAttacking = currentHour >= location.arrivalHour && currentHour < location.departureHour

        return isStart || isEnd || isAttacking
    })

    const [showDragonHealth, setShowDragonHealth] = useState(false)

    const maxDragonHealth = 147
    const dragonHp = Math.max(0, maxDragonHealth - locations.reduce((total, location)=>{
        return total + calculateLocationStats(location, currentHour).totalDamage
    }, 0))
    
    return (
        <div className="map-container" 
            onClick={() => {
                onSelectLocation(null) 
                setShowDragonHealth(false)}}>
            <Image
                src="/images/dragons-flight-path.png"
                alt="Dragon's Flight Path"
                // 1102 x 1700
                height={1102}
                width={1700}
                priority
                sizes="100vw"
                className="map-image"
            />

            <div className="map-markers">
                {locations.map(location => (
                    <button
                        key={location.id}
                        className={`map-marker 
                            ${selectedLocation === location.id? 'selected': ''}`}
                        style={{left: `${location.x}%`, top: `${location.y}%`,}}
                        onClick={(event)=> {
                            event.stopPropagation() 
                            onSelectLocation(location.id)}}
                        title={location.name}
                    />  
                ))}

                {dragonPosition && (
                    <div className="dragon-marker" 
                        style={{left: `${dragonPosition.x}%`, top: `${dragonPosition.y}%`,}}
                        onClick={(event)=>{
                            event.stopPropagation()
                            setShowDragonHealth(true)
                            if(currentLocation) onSelectLocation(currentLocation.id)
                        }}
                    >
                        <Image
                            src="/images/dragon.webp"
                            alt="Dragon"
                            height={30}
                            width={30}
                            loading="eager"
                        />

                        {showDragonHealth && (
                            <div className="dragon-health">
                                {Math.floor(dragonHp)}/{maxDragonHealth}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
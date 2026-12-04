'use client'

import Image from "next/image"
import { ScheduledLocation } from "@/utils/schedule"

type MapViewProps = {
    locations: ScheduledLocation[]
    selectedLocation: string | null
    currentHour: number
    onSelectLocation: (id: string | null) => void
}

export default function MapView({
    locations,
    selectedLocation,
    currentHour,
    onSelectLocation,
}: MapViewProps) {
    const dragonLocation = locations.find(location => 
        currentHour >= location.arrivalHour && 
        currentHour < location.departureHour)
    
    return (
        <div className="map-container" onClick={() => onSelectLocation(null)}>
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

                {dragonLocation && (
                    <div className="dragon-marker" 
                        style={{left: `${dragonLocation.x}%`, top: `${dragonLocation.y}%`,}}
                    >
                        Dragon!
                    </div>
                )}
            </div>
        </div>
    )
}
'use client'

import { useState } from "react";

import { locations } from "@/data/locations";

import { calculateSchedule } from "@/utils/schedule";
import { calculateLocationStats } from "@/utils/locationStats";

import MapView from "@/components/MapView";
import LocationPanel from "@/components/LocationPanel";
import TimeTracker from "@/components/TimeTracker";
import TrackerSettingsPanel from "@/components/TrackerSettings";
import { TrackerSettings } from "@/types/tracker";

export default function Home() {

  const [elapsedIntervals, setElapsedIntervals] = useState(0)
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

  const [trackerSettings, setTrackerSettings] = useState<TrackerSettings>({
    startingTimeMinutes: 0, locationOverrides: {}})

  const scheduledLocations = calculateSchedule(locations, trackerSettings.locationOverrides)
  const activeLocation  = scheduledLocations.find(location => location.id == selectedLocation)

  const currentHour = elapsedIntervals * 0.5
  const totalDeaths = scheduledLocations.reduce((total, location)=>{
    const stats = calculateLocationStats(location, currentHour)
    return total + stats.totalDeaths
  }, 0)

  const totalDamage = scheduledLocations.reduce((total, location)=>{
    const stats = calculateLocationStats(location, currentHour)
    return total + stats.totalDamage
  }, 0)

  return (
    <main className="home-page">

      <section className="map-layout">

        <MapView
          locations={scheduledLocations}
          selectedLocation={selectedLocation}
          currentHour={currentHour}
          onSelectLocation={setSelectedLocation}  
        />

        {activeLocation && (
          <LocationPanel
            location={activeLocation}
            currentHour={currentHour}
          />
        )}
        
      </section>

      <TimeTracker
        elapsedIntervals={elapsedIntervals}
        onTimeChange={setElapsedIntervals}
        totalDeaths={totalDeaths}
        startingTimeMinutes={trackerSettings.startingTimeMinutes}
      />

      <TrackerSettingsPanel
        locations={scheduledLocations}
        settings={trackerSettings}
        onSettingsChange={setTrackerSettings}
      />

    </main>
  );
}

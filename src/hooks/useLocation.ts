'use client'

import { useEffect, useState } from 'react'

interface LocationData {
  latitude: number | null
  longitude: number | null
  city?: string
  country?: string
  error?: string
}

export default function useLocation() {
  const [location, setLocation] = useState<LocationData>({
    latitude: null,
    longitude: null,
  })

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({ latitude: null, longitude: null, error: 'Geolocation not supported' })
      return
    }

    // navigator.geolocation.getCurrentPosition(
    //   async (position) => {
    //     const { latitude, longitude } = position.coords
    //     try {
    //       // Reverse geocoding using OpenStreetMap
    //       const res = await fetch(
    //         `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
    //       )
    //       const data = await res.json()
    //       setLocation({
    //         latitude,
    //         longitude,
    //         city: data.address?.city || data.address?.town || data.address?.village,
    //         country: data.address?.country,
    //       })
    //     } catch {
    //       setLocation({ latitude, longitude, error: 'Unable to fetch location' })
    //     }
    //   },
    //   (error) => {
    //     setLocation({ latitude: null, longitude: null, error: error.message })
    //   }
    // )
  }, [])

  return location
}

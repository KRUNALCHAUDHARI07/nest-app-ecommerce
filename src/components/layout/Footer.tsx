'use client'

import useLocation from '@/hooks/useLocation'

export default function Footer() {
  const { city, country } = useLocation()

  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm">
          © {new Date().getFullYear()} MyNextApp. All rights reserved.
        </p>

        <div className="text-sm mt-2 sm:mt-0">
          🌍 {city && country ? `${city}, ${country}` : 'Fetching location...'}
        </div>
      </div>
    </footer>
  )
}

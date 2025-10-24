import { useEffect } from 'react'

interface VisitorData {
  location: string
  ip: string
  timezone: string
  isp: string
  device: string
  screen: string
  language: string
  referrer: string
  utcTime: string
}

export function useVisitorTracking() {
  useEffect(() => {
    const trackVisitor = async () => {
      try {
        // Get basic visitor data
        const visitorData: VisitorData = {
          location: 'Unknown', // Will be updated by IP lookup
          ip: 'Unknown', // Will be updated by IP lookup
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          isp: 'Unknown', // Will be updated by IP lookup
          device: navigator.userAgent,
          screen: `${screen.width}x${screen.height}`,
          language: navigator.language,
          referrer: document.referrer || 'Direct',
          utcTime: new Date().toLocaleString('en-US', { 
            timeZone: 'UTC',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })
        }

        // Try to get IP and location data
        try {
          const ipResponse = await fetch('https://ipapi.co/json/')
          const ipData = await ipResponse.json()
          
          visitorData.location = `${ipData.city}, ${ipData.region}, ${ipData.country_name}`
          visitorData.ip = ipData.ip
          visitorData.isp = ipData.org
        } catch (ipError) {
          console.log('Could not fetch IP data, using defaults')
        }

        // Send to Telegram
        await fetch('/api/telegram/visitor', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(visitorData)
        })
      } catch (error) {
        console.error('Error tracking visitor:', error)
      }
    }

    trackVisitor()
  }, [])
}

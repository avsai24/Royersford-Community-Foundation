import { useEffect } from 'react'

const ART_CENTER_URL = 'https://d2jrud1xn7maj1.cloudfront.net/'

export default function ArtRedirect() {
  useEffect(() => {
    window.location.replace(ART_CENTER_URL)
  }, [])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100svh',
        gap: '1rem',
        fontFamily: "'DM Sans', system-ui, sans-serif",
        color: '#0C1F44',
        background: '#F4F6FA',
      }}
    >
      <img src="/images/logo.png" alt="Royersford Community Foundation" style={{ height: '56px' }} />
      <p style={{ fontSize: '1rem', fontWeight: 400, color: 'rgba(12,31,68,0.5)' }}>
        Redirecting to Royersford Community Art Center&hellip;
      </p>
    </div>
  )
}

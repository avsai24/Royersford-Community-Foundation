import Navbar from '../components/Navbar'
import ComingSoon from '../components/ComingSoon'
import Footer from '../components/Footer'

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ComingSoon
          overline="Community Events — Royersford Community Foundation"
          lines={[
            { text: 'Gathering,',  style: 'light' },
            { text: 'CELEBRATING,', style: 'bold'  },
            { text: 'Coming Soon.', style: 'accent' },
          ]}
          description="The Royersford Community Foundation is curating a calendar of meaningful events — from local parades and seasonal festivals to civic ceremonies and neighborhood gatherings. This page will serve as the definitive hub for community programming in the borough."
          statusItems={[
            'Annual community parade programming',
            'Seasonal celebration & festival calendar',
            'Neighborhood block event coordination',
            'Civic ceremony announcements',
            'Volunteer & participation sign-ups',
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

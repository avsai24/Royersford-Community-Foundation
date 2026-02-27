import Navbar from '../components/Navbar'
import ComingSoon from '../components/ComingSoon'
import Footer from '../components/Footer'

export default function CivicPage() {
  return (
    <>
      <Navbar />
      <main>
        <ComingSoon
          overline="Civic Improvements — Royersford Community Foundation"
          lines={[
            { text: 'Investing',   style: 'light' },
            { text: 'IN ROYERSFORD,', style: 'bold'  },
            { text: 'Coming Soon.', style: 'accent' },
          ]}
          description="The Foundation is actively planning public space enhancements, park revitalization projects, and infrastructure investments that will strengthen the physical character of our borough for generations to come. Full project details will be published here as initiatives are confirmed."
          statusItems={[
            'Public park revitalization projects',
            'Streetscape & beautification initiatives',
            'Community infrastructure planning',
            'Borough partnership announcements',
            'Resident feedback & engagement programs',
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

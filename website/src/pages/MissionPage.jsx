import Navbar from '../components/Navbar'
import ComingSoon from '../components/ComingSoon'
import Footer from '../components/Footer'

export default function MissionPage() {
  return (
    <>
      <Navbar />
      <main>
        <ComingSoon
          overline="Our Mission — Royersford Community Foundation"
          lines={[
            { text: 'Rooted in',    style: 'light'  },
            { text: 'ROYERSFORD,',  style: 'bold'   },
            { text: 'Coming Soon.', style: 'accent' },
          ]}
          description="The Royersford Community Foundation was established to strengthen borough life through three enduring pillars: community events, civic improvements, and publicly accessible art. This page will share our founding story, board leadership, long-term vision, and the initiatives shaping Royersford for generations to come."
          statusItems={[
            'Foundation history & founding story',
            'Board of directors & leadership',
            'Three-pillar vision statement',
            '501(c)(3) nonprofit mission overview',
            'Strategic priorities & annual goals',
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

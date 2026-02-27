import Navbar from '../components/Navbar'
import ComingSoon from '../components/ComingSoon'
import Footer from '../components/Footer'

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ComingSoon
          overline="Support the Foundation — Royersford Community Foundation"
          lines={[
            { text: 'Invest in',     style: 'light'  },
            { text: 'YOUR BOROUGH,', style: 'bold'   },
            { text: 'Coming Soon.',  style: 'accent' },
          ]}
          description="As a 501(c)(3) nonprofit, the Royersford Community Foundation depends entirely on the generosity of residents, local businesses, and civic partners. This page will provide secure donation options, grant partnership information, and direct contact with foundation leadership."
          statusItems={[
            'Online donation portal (tax-deductible)',
            'Corporate & business sponsorship tiers',
            'Grant & partnership inquiry form',
            'Direct contact with board leadership',
            'Volunteer & in-kind giving opportunities',
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

import React from 'react'
import { GridItem } from './grid-item'
import BankOffersCarousel from './offer-carousel'

type Props = {}

const ProductGrid = (props: Props) => {
  return (
    <div className='p-[56px]'>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
        {/* Row 1: Nord 4 & Nord CE4 */}
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='light'
            product={{
              image: "/pages/landing-page/product/grid/g-1.jpg",
              tagline: "Pedal to the Metal",
              title: "OnePlus Nord 4",
              notes: ["From ₹26,999", "Get free Phone Case & Screen Protector with every purchase. *First come first served."],
              buyNow: {
                text: "Buy Now",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />
          <BankOffersCarousel bankOffers={[
            {
              offer: "Get free Phone Case & Screen Protector with every purchase. *First come first served."
            },
            {
              offer: "Get free Phone Case & Screen Protector with every purchase. *First come first served."
            },
            {
              offer: "Get free Phone Case & Screen Protector with every purchase. *First come first served."
            },
          ]}
            mode='light'
          />
        </div>
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='light'
            product={{
              image: "/pages/landing-page/product/grid/g-2.jpg",
              tagline: "All Power. All You.",
              title: "OnePlus Nord CE4",
              notes: ["From ₹19,999 incl. bank discount.", "Get free Screen Protector with every purchase. *First come first served."],
              buyNow: {
                text: "Buy Now",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />

          <BankOffersCarousel bankOffers={[
            {
              offer: "Get a free Screen Protector with every purchase. *First come first served."
            }
          ]}
            mode='light'
          />
        </div>

        {/* Row 2: Buds 4 & Bullets Wireless Z3 */}
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='dark'
            product={{
              image: "/pages/landing-page/product/grid/g-3.jpg",
              tagline: "Smoother Sound. Smarter Silence.",
              title: "OnePlus Buds 4",
              notes: ["From ₹5,499 incl. ₹500 bank instant discount."],
              buyNow: {
                text: "Buy Now",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />
          <BankOffersCarousel bankOffers={[
            {
              offer: "Save ₹500 by Instant Bank Discount on select bank"
            }
          ]}
            mode='light'
          />
        </div>
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='light'
            product={{
              image: "/pages/landing-page/product/grid/g-4.jpg",
              tagline: "Powered To Play All Day",
              title: "OnePlus Bullets Wireless Z3",
              notes: ["From ₹1,349 incl. ₹150 instant bank discount."],
              buyNow: {
                text: "Buy Now",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />
          <BankOffersCarousel bankOffers={[
            {
              offer: "Get additional ₹200 off via RCC Membership Tier Benefit (Insider & above)"
            }
          ]}
            mode='light'
          />
        </div>

        {/* Row 3: Buds Pro 3 & Pad 2 */}
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='dark'
            product={{
              image: "/pages/landing-page/product/grid/g-5.jpg",
              tagline: "Perfection at Play",
              title: "OnePlus Buds Pro 3",
              notes: ["From ₹9,999 incl. ₹1,000 instant bank discount."],
              buyNow: {
                text: "Buy Now",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />
          <BankOffersCarousel bankOffers={[
            {
              offer: "Exclusive discount for students ₹1000 off."
            }
          ]}
            mode='light'
          />
        </div>
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='light'
            product={{
              image: "/pages/landing-page/product/grid/g-6.jpg",
              tagline: "Life Made Smooth",
              title: "OnePlus Pad 2",
              notes: ["From ₹31,999 incl. ₹3,000 instant bank discount."],
              buyNow: {
                text: "Buy Now",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />
          <BankOffersCarousel bankOffers={[
            {
              offer: "Get additional ₹1500 off via RCC Membership Tier Benefit (Insider & above)."
            }
          ]}
            mode='light'
          />
        </div>

        {/* Row 4: Watch 2 & Pad 3 */}
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='light'
            product={{
              image: "/pages/landing-page/product/grid/g-7.jpg",
              tagline: "Your Partner in Time",
              title: "OnePlus Watch 2",
              notes: ["From ₹14,749."],
              buyNow: {
                text: "Buy Now",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />
          <BankOffersCarousel bankOffers={[
            {
              offer: "Enjoy ₹3,250 price drop"
            }
          ]}
            mode='light'
          />
        </div>
        <div className="flex items-center flex-col justify-center w-full mb-2">
          <GridItem
            mode='light'
            product={{
              image: "/pages/landing-page/product/grid/g-8.jpg",
              tagline: "Masterful by Every Measure.",
              title: "OnePlus Pad 3 Coming Soon",
              notes: ["Tap 'Notify Me' to get early bird coupon on OnePlus Pad 3"],
              buyNow: {
                text: "Notify Me",
                href: "#",
              },
              learnMore: {
                text: "Learn More",
                href: "#",
              }
            }}
          />
          <BankOffersCarousel bankOffers={[
            {
              offer: "Get free Phone Case & Screen Protector with every purchase. *First come first served."
            }
          ]}
            mode='light'
          />
        </div>
      </div>
    </div>
  )
}

export default ProductGrid
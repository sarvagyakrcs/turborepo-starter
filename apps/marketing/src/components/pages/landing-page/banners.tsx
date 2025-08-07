import React from 'react'
import Banner from './banner-component'

type Props = {}

const Banners = (props: Props) => {
    return (
        <div>
            <div className="hidden md:block">
                <Banner
                    href="https://www.oneplus.com/in/products/oneplus-nord-5"
                    variant="left-right"
                    image="https://cdn.cdn-sk.workers.dev/get/duxkpglrl2f2iljl12i8y-b-1.jpg"
                    height={650}
                    leftContent={{
                        tagline: 'Light Speed. Night Legend.',
                        title: 'OnePlus Nord 5',
                        note: ['From ₹29,749 incl. bank offers.', 'Enjoy Upto 6 months No-Cost EMI', 'Hot Sale now!'],
                        buy: {
                            text: 'Buy Now',
                            href: "https://www.oneplus.com/in/products/oneplus-nord-5",
                        },
                        learn: {
                            text: 'Learn More',
                            href: "https://www.oneplus.com/in/products/oneplus-nord-5"
                        }
                    }}
                    rightContent={{
                        tagline: 'Max Performance. Big-time Battery.',
                        title: 'OnePlus Nord CE5',
                        note: ['From ₹22,749 incl. bank offers.', 'Enjoy Upto 6 months No-Cost EMI', 'Hot Sale now!'],
                        buy: {
                            text: 'Buy Now',
                            href: "https://www.oneplus.com/in/products/oneplus-nord-ce-5",
                        },
                        learn: {
                            text: 'Learn More',
                            href: "https://www.oneplus.com/in/products/oneplus-nord-ce-5"
                        }
                    }}
                />
            </div>
            <Banner
                variant="center-top"
                href="https://www.oneplus.com/in/products/oneplus-pad-lite"
                image="https://cdn.cdn-sk.workers.dev/get/xfxbztln4gxa7f96qyg5y-b-2.jpg"
                height={650}
                centerTopContent={{
                    tagline: "Supersize Your Play",
                    title: "OnePlus Pad Lite",
                    note: ["Sale is live now! From ₹12,999 incl. ₹2,000 instant bank discount."],
                    buy: {
                        text: "Buy Now",
                        href: "https://www.oneplus.com/in/products/oneplus-pad-lite",
                    },
                    learn: {
                        text: "Learn More",
                        href: "https://www.oneplus.com/in/products/oneplus-pad-lite"
                    }
                }}
            />
            <Banner
                variant="center-top"
                href="https://www.oneplus.com/in/products/oneplus-pad-lite"
                image="/global/banners/b-3.jpg"
                height={650}
                centerTopContent={{
                    title: "OnePlus Independence Day Sale is<br /> Live!",
                    note: ["Up to 62% off", "Enjoy Upto 6 months No-Cost EMI",],
                        buy: {
                        text: "Buy Now",
                        href: "https://www.oneplus.com/in/products/oneplus-pad-lite",
                    },
                    learn: {
                        text: "Learn More",
                        href: "https://www.oneplus.com/in/products/oneplus-pad-lite"
                    }
                }}
            />
            <Banner
                variant="center-top"
                href="https://www.oneplus.com/in/products/oneplus-pad-lite"
                image="/global/banners/b-4.jpg"
                height={650}
                centerTopContent={{
                    tagline: "Stronger, Smarter, Smaller",
                    title: "OnePlus 13s",
                    note: ["From ₹49,999 incl. bank offers", "Get free duffel gag & hole-pattern case on OnePlus 13s (Insider & Above)",],
                    buy: {
                        text: "Buy Now",
                        href: "https://www.oneplus.com/in/products/oneplus-pad-lite",
                    },
                    learn: {
                        text: "Learn More",
                        href: "https://www.oneplus.com/in/products/oneplus-pad-lite"
                    }
                }}
                bankOffers={[
                    {
                        logo: "/offers/bank/icici.png",
                        offer: "₹5,000 Instant Discount on ICICI Bank Credit Cards (EMI & Non-EMI)"
                    },
                    {
                        logo: "/offers/bank/rbl.png",
                        offer: "₹5,000 Instant Discount on RBL Bank Credit Cards (EMI & Non-EMI)."
                    }
                ]}
            />
            <Banner
                href="https://www.oneplus.com/in/products/oneplus-nord-5"
                textMode="dark"
                variant="left-right"
                image="/global/banners/b-5.jpg"
                height={650}
                leftContent={{
                    tagline: 'Pro. Everywhere.',
                    title: 'OnePlus 13',
                    note: ['From ₹62,999', 'Enjoy Upto 6 months No-Cost EMI'],
                    buy: {
                        text: 'Buy Now',
                        href: "https://www.oneplus.com/in/products/oneplus-nord-5",
                    },
                    learn: {
                        text: 'Learn More',
                        href: "https://www.oneplus.com/in/products/oneplus-nord-5"
                    }
                }}
                rightContent={{
                    tagline: 'Pro. Everywhere.',
                    title: 'OnePlus 13R',
                    note: ['From ₹36,749 incl. bank offers', 'Enjoy Upto 6 months No-Cost EMI'],
                    buy: {
                        text: 'Buy Now',
                        href: "https://www.oneplus.com/in/products/oneplus-nord-ce-5",
                    },
                    learn: {
                        text: 'Learn More',
                        href: "https://www.oneplus.com/in/products/oneplus-nord-ce-5"
                    }
                }}
            />
        </div>
    )
}

export default Banners
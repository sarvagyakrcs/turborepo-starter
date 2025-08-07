// banner
export type TextContent = {
    tagline?: string
    title: string
    note: string[]
    buy: {
        text: string,
        href: string,
    }
    learn: {
        text: string,
        href: string,
    }
}

// bank offer carousel
export type Offers = {
    logo?: string,
    offer: string,
}

// product grid
export type Product = {
    image: string,
    tagline: string,
    title: string,
    notes: string[],
    buyNow: {
        text: string,
        href: string,
    },
    learnMore: {
        text: string,
        href: string,
    }
}
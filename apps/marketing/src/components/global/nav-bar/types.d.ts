export type MenuItem = {
    label: string,
    href: string,
    flyout?: FlyoutOptions
}

export type FlyoutOptions = {
    heading: string;
    lines: ProductLine[]
}

export type ProductLine = {
    lineHeding: string,
    items : {
        label: string,
        image: string,
        href: string,
        new?: boolean,
    }[]
}
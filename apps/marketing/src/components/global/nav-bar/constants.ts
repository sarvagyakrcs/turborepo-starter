import { MenuItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
    {
        label: "Store",
        href: "/",
        flyout: {
            heading: "Shop in OnePlus Store",
            lines: [
                {
                    lineHeding: "",
                    items: [
                        {
                            label: "Phone",
                            image: "https://cdn.cdn-sk.workers.dev/get/iwvxh1ltagy3hu81su1ga-phone.png",
                            href: "/about",
                            new: false,
                        },
                        {
                            label: "Tablet",
                            image: "https://cdn.cdn-sk.workers.dev/get/2zd65nntdri5ev3s1ithw-tablet.png",
                            href: "/about",
                            new: false,
                        },
                        {
                            label: "Audio",
                            image: "https://cdn.cdn-sk.workers.dev/get/8l5df9noo83yldkwikdhv-audio.png",
                            href: "/about",
                            new: false,
                        },
                        {
                            label: "Wearables",
                            image: "https://cdn.cdn-sk.workers.dev/get/q0u3ncicrj8txtaby10r6-wearables.png",
                            href: "/about",
                            new: false,
                        },
                        {
                            label: "Cases & Protection",
                            image: "https://cdn.cdn-sk.workers.dev/get/tkrrrfqhvun4vegj9jubn-cases&protection.png",
                            href: "/about",
                            new: false,
                        }
                    ]
                }
            ]
        }
    },
    {
        label: "Phone",
        href: "/about",
        flyout: {
            heading: "Explore All Phone",
            lines: [
                {
                    lineHeding: "Flagship Series",
                    items: [
                        {
                            label: "OnePlus 13s",
                            image: "https://cdn.cdn-sk.workers.dev/get/zvrnd0ol2idj88y07bqqj-13S.png",
                            href: "/about",
                            new: true,
                        },
                        {
                            label: "OnePlus 13",
                            image: "https://cdn.cdn-sk.workers.dev/get/lgdf6o54fmeei1ngrn9zd-13.png",
                            href: "/about",
                            new: false,
                        },
                        {
                            label: "OnePlus 13R",
                            image: "https://cdn.cdn-sk.workers.dev/get/scdlqqko7wddekyy5ng6s-13R.png",
                            href: "/about",
                            new: false,
                        },
                    ]
                },
                {
                    lineHeding: "Nord Series",
                    items: [
                        {
                            label: "OnePlus Nord 5",
                            image: "https://cdn.cdn-sk.workers.dev/get/vmkl8xb7wodjgcz07hvq5-5.png",
                            href: "/about",
                            new: true,
                        },
                        {
                            label: "OnePlus Nord CE5",
                            image: "https://cdn.cdn-sk.workers.dev/get/l48eb0ygzsywa746v2wi9-CE5.png",
                            href: "/about",
                            new: true,
                        },
                        {
                            label: "OnePlus Nord 4S",
                            image: "https://cdn.cdn-sk.workers.dev/get/ix0zfq33vmddpgo6b9yvw-4S.png",
                            href: "/about",
                            new: false,
                        },
                        {
                            label: "OnePlus Nord 4",
                            image: "https://cdn.cdn-sk.workers.dev/get/ldnegaavmqaoyrco5vxij-4.png",
                            href: "/about",
                            new: false,
                        },
                        {
                            label: "OnePlus Nord 4R",
                            image: "https://cdn.cdn-sk.workers.dev/get/rd7h40vmbhii8ime8ox48-4R.png",
                            href: "/about",
                            new: false,
                        },
                    ]
                }
            ]   
        }
    },
    {
        label: "Tablet",
        href: "/about",
    },
    {
        label: "Wearables",
        href: "/about",
    },
    {
        label: "TV",
        href: "/about",
    },
    {
        label: "Audio",
        href: "/about",
    },
    {
        label: "Accessories",
        href: "/about",
    },
    {
        label: "Services",
        href: "/about",
    },
    {
        label: "Support",
        href: "/about",
    }
]
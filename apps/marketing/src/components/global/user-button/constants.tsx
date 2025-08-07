import { Coins, CornerLeftUpIcon, DollarSign, MedalIcon, PackageIcon, User2Icon } from "lucide-react"

export const USER_BUTTON_MENU_ITEMS : {
    icon: React.ReactNode
    label: string
    href: string
}[] = [
    {
        icon: <PackageIcon size={20} className='stroke-1' />,
        label: "Orders",
        href: "/sign-in",
    },
    {
        icon: <User2Icon size={20} className='stroke-1' />,
        label: "Account",
        href: "/sign-in",
    },
    {
        icon: <MedalIcon size={20} className='stroke-1' />,
        label: "Achievement",
        href: "/sign-in",
    },
    {
        icon: <CornerLeftUpIcon size={20} className='stroke-1' />,
        label: "Coupons",
        href: "/sign-in",
    },
    {
        icon: <Coins size={20} className='stroke-1' />,
        label: "Red Coins",
        href: "/sign-in",
    },
    {
        icon: <DollarSign size={20} className='stroke-1' />,
        label: "Red Club",
        href: "/sign-in",
    },
]
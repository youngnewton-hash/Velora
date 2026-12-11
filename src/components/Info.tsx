import { VanIcon, ShieldCheck, Headset, Recycle } from "lucide-react"

function Info() {
    return (
    <div className="grid grid-cols-2 gap-x-4 px-4 py-3 sm:px-6 lg:grid-cols-4 lg:gap-x-6">
        {[
            { Icon: VanIcon, label: "Fast Delivery" },
            { Icon: ShieldCheck, label: "Secure Payment" },
            { Icon: Headset, label: "24/7 Support" },
            { Icon: Recycle, label: "Eco-Friendly" },
        ].map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 border-b border-gray-200 px-2 py-4 text-center">
                <Icon aria-hidden="true" className="h-6 w-6 shrink-0" />
                <span className="text-sm leading-5 sm:text-base">{label}</span>
            </div>
        ))}
    </div>
    )
}

export default Info
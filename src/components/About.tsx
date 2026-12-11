import { ArrowRight, Check } from "lucide-react"
import { Link } from "react-router-dom"

const values = ["Easy-to-wear essentials", "A considered everyday collection", "Style for wherever life takes you"]

function About() {
    return (
        <section id="about" aria-labelledby="about-title" className="scroll-mt-6 bg-[#f5f2eb]">
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
                <img
                    src="/photos/photo-1556821840-3a63f95609a7.jpeg"
                    alt="A relaxed everyday style from the Velora collection"
                    loading="lazy"
                    className="h-72 w-full rounded-lg object-cover sm:h-96 lg:h-[460px]"
                />
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-900">A little about us</p>
                    <h2 id="about-title" className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
                        Everyday pieces. A style that feels like you.
                    </h2>
                    <p className="mt-5 text-base leading-7 text-gray-700">
                        Velora brings together clothing, shoes, and accessories to make getting dressed feel simple.
                        We believe the best wardrobe is made of pieces you reach for often and feel good wearing.
                    </p>
                    <ul className="mt-6 space-y-3">
                        {values.map((value) => (
                            <li key={value} className="flex items-center gap-3 text-sm text-gray-800">
                                <Check aria-hidden="true" size={17} className="shrink-0 text-green-800" />
                                {value}
                            </li>
                        ))}
                    </ul>
                    <Link
                        to="/shop"
                        className="mt-8 inline-flex items-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                    >
                        Explore the collection
                        <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default About

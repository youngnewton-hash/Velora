import { useState, type FormEvent } from "react"
import { Mail, MessageCircle, Send } from "lucide-react"
import { contactEmail, whatsappNumber } from "../utils/contact"

function Contact() {
    const [submissionMessage, setSubmissionMessage] = useState("")

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const name = String(formData.get("name") ?? "").trim()
        const email = String(formData.get("email") ?? "").trim()
        const message = String(formData.get("message") ?? "").trim()
        const whatsappMessage = [
            `Hello Velora, my name is ${name}.`,
            email ? `My email is ${email}.` : "",
            "",
            message,
        ].filter(Boolean).join("\n")

        window.open(
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
            "_blank",
            "noopener,noreferrer",
        )
        setSubmissionMessage("WhatsApp should open with your message ready to send.")
        event.currentTarget.reset()
    }

    return (
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-6 bg-[#10120f] text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4a72c]">We’re here to help</p>
                    <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Let’s talk.
                    </h2>
                    <p className="mt-4 max-w-lg text-base leading-7 text-gray-300">
                        Questions about sizing, an order, or finding the right piece? Send us a message and we’ll be happy to help.
                    </p>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        <a
                            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Velora, I have a question.")}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 rounded-lg border border-white/15 p-4 transition-colors hover:border-[#25D366]/70 hover:bg-white/5"
                        >
                            <MessageCircle aria-hidden="true" className="text-[#25D366]" size={21} />
                            <span>
                                <span className="block text-sm font-medium text-white">WhatsApp</span>
                                <span className="mt-1 block text-xs text-gray-400">Chat with our team</span>
                            </span>
                        </a>
                        <a
                            href={`mailto:${contactEmail}`}
                            className="flex items-center gap-3 rounded-lg border border-white/15 p-4 transition-colors hover:border-[#d4a72c]/70 hover:bg-white/5"
                        >
                            <Mail aria-hidden="true" className="text-[#d4a72c]" size={21} />
                            <span>
                                <span className="block text-sm font-medium text-white">Email</span>
                                <span className="mt-1 block break-all text-xs text-gray-400">{contactEmail}</span>
                            </span>
                        </a>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 text-gray-950 sm:p-7">
                    <h3 className="text-lg font-semibold">Send us a message</h3>
                    <div className="mt-5 grid gap-4">
                        <div>
                            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">Your name</label>
                            <input
                                id="contact-name"
                                name="name"
                                autoComplete="name"
                                required
                                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                            />
                        </div>
                        <div>
                            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">Email (optional)</label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                            />
                        </div>
                        <div>
                            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">How can we help?</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={4}
                                required
                                className="w-full resize-y rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
                            />
                        </div>
                        <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                        >
                            Send via WhatsApp
                            <Send aria-hidden="true" size={16} />
                        </button>
                        <p aria-live="polite" className="min-h-5 text-xs text-gray-600">{submissionMessage}</p>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Contact

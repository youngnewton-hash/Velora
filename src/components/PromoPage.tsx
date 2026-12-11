function PromoPage() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">
      <img
        src="/photos/hero-img2.webp"
        alt="Premium men's fashion"
        className="h-72 w-full object-cover sm:h-96 lg:h-[420px] rounded-lg"
        width={1920}
      />
      <div className="w-full max-w-xl text-left lg:justify-self-end">
        
        <p className="text-sm font-semibold text-green-700">Limited Time Offer</p>
        <h1 className="text-5xl font-bold text-black sm:text-6xl">Up To <span className="text-green-700">50%</span> Off</h1>
        <p className="mt-4 text-lg text-black">Grab the best deals before they're gone!</p>
        <div className="flex items-center justify-start gap-4 pt-4">
          <button className="rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-800">
            Shop the Sale
          </button>
        </div>
      </div>
    </section>
  )
}

export default PromoPage
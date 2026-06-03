import { pricing } from "@/data/pricing";

export default function Pricing() {
  return (
    <section
        id="harga"
        className="
          relative
          py-24
          overflow-hidden

          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: "url('/bg-pricing.png')",
        }}
      >
        <div
          className="
            absolute
            inset-0

            bg-gradient-to-b
            from-[#0A0015]/45
            via-[#0A0015]/35
            to-[#0A0015]/45
          "
        />
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl font-bold">
          Paket <span className="text-fuchsia-500">Berlangganan</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Pilih paket terbaik sesuai kebutuhan Anda.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {pricing.map((pkg) => (
          <div
            key={pkg.title}
            className={`rounded-3xl p-8 border transition-all duration-300 ${
              pkg.popular
                ? "border-fuchsia-500 bg-fuchsia-900/10 scale-105"
                : "border-purple-800 bg-[#170028]"
            }`}
          >
            {pkg.popular && (
              <div className="mb-4 inline-block bg-fuchsia-600 px-3 py-1 rounded-full text-sm font-semibold">
                Terlaris
              </div>
            )}

            <h3 className="text-2xl font-bold text-white">
              {pkg.title}
            </h3>

            <div className="text-4xl font-bold mt-6 text-fuchsia-400">
              {pkg.price}
            </div>

            <ul className="mt-6 space-y-3 text-gray-300">
              <li>✓ Semua Channel Premium</li>
              <li>✓ Film & Series Terbaru</li>
              <li>✓ Kualitas HD / Full HD / 4K</li>
              <li>✓ Support Semua Device</li>
            </ul>

            <a
              href={`https://wa.me/6281381836963?text=${encodeURIComponent(
                `Halo admin, saya ingin berlangganan paket ${pkg.title}`
              )}`}
              className="block text-center mt-8 bg-fuchsia-600 hover:bg-fuchsia-500 py-3 rounded-xl font-semibold"
            >
              Pilih Paket
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
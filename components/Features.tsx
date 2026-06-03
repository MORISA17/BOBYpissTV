import { features } from "@/data/features";

export default function Pricing() {
  return (
    <section id="features"
        className="
          relative
          py-24
          overflow-hidden

          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: "url('/bg-features.png')",
        }}
      >
        <div
          className="
            absolute
            inset-0

            bg-gradient-to-b
            from-[#0A0015]/60
            via-[#0A0015]/50
            to-[#0A0015]/60
          "
        />
        <div
          className="
            absolute
            top-0
            left-0

            w-[500px]
            h-[500px]

            bg-fuchsia-600/10
            blur-[150px]
            rounded-full
          "
        />

        <div
          className="
            absolute
            bottom-0
            right-0

            w-[500px]
            h-[500px]

            bg-purple-600/10
            blur-[150px]
            rounded-full
          "
        />
        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)]" />

        <div className="container mx-auto px-6 relative z-10">

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Mengapa Memilih{" "}
              <span className="text-fuchsia-500">
                BOBYpiss Premium TV?
              </span>
            </h2>

            <p className="text-gray-400 mt-4 text-lg">
              Nikmati pengalaman streaming premium dengan performa terbaik.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-20 gap-y-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-5 group"
                >
                  {/* ICON */}
                  <div
                    className="
                      w-16 h-16
                      rounded-2xl
                      flex items-center justify-center

                      bg-purple-900/20
                      border border-fuchsia-500/20

                      shadow-[0_0_15px_rgba(217,70,239,0.25)]

                      group-hover:shadow-[0_0_30px_rgba(217,70,239,0.7)]
                      group-hover:border-fuchsia-400/50
                      group-hover:scale-110

                      transition-all duration-300
                    "
                  >
                    <Icon
                      size={30}
                      className="
                        text-fuchsia-400
                        drop-shadow-[0_0_10px_rgba(217,70,239,0.9)]
                      "
                    />
                  </div>

                  {/* TEXT */}
                  <h3 className="text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                </div>
              );
            })}
          </div>

        </div>
      </section>
  );
}
      
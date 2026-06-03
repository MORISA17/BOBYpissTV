import { steps } from "@/data/steps";

export default function HowToSubscribe() {
  return (
      <section
        id="HowToSubscribe"
        className="
          relative
          py-24
          overflow-hidden

          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: "url('/bg-howto.png')",
        }}
      >
        <div className="container mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Cara <span className="text-fuchsia-500">Berlangganan</span>
            </h2>

            <p className="text-gray-400 mt-4">
              Hanya perlu beberapa langkah sederhana untuk mulai menikmati layanan premium.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={index}
                  className="
                    relative
                    bg-[#140021]
                    border border-purple-800/40
                    rounded-3xl
                    p-8
                    text-center
                    group
                    hover:border-fuchsia-500/50
                    transition-all duration-300
                  "
                >
                  {/* Nomor */}
                  <div
                    className="
                      absolute
                      -top-4
                      left-1/2
                      -translate-x-1/2

                      w-10 h-10
                      rounded-full

                      bg-fuchsia-600
                      text-white
                      font-bold

                      flex items-center justify-center
                    "
                  >
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div
                    className="
                      mt-6
                      mx-auto
                      w-20 h-20
                      rounded-2xl

                      bg-purple-900/20
                      border border-fuchsia-500/20

                      flex items-center justify-center

                      shadow-[0_0_20px_rgba(217,70,239,0.25)]

                      group-hover:shadow-[0_0_40px_rgba(217,70,239,0.7)]
                      transition-all duration-300
                    "
                  >
                    <Icon
                      size={36}
                      className="
                        text-fuchsia-400
                        drop-shadow-[0_0_10px_rgba(217,70,239,0.9)]
                      "
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>
  );
}
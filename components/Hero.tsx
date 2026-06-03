import {
  Tv,
  Film,
  Trophy,
  Gamepad2,
  Music4,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      className="
        relative
        min-h-screen

        bg-cover
        bg-center
        bg-no-repeat
      "
      style={{
        backgroundImage: "url('/hero-bg.png')",
      }}
    >
      <div
        className="
          absolute
          inset-0

          bg-gradient-to-r
          from-[#0A0015]/95
          via-[#0A0015]/80
          to-[#0A0015]/40
        "
      />

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-fuchsia-600/10 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" />

      <Tv
        className="
          absolute
          top-20
          left-10
          w-24
          h-24
          text-fuchsia-500/10
          rotate-[-20deg]
        "
      />

      <Film
        className="
          absolute
          top-40
          right-20
          w-28
          h-28
          text-purple-500/10
          rotate-[15deg]
        "
      />

      <Trophy
        className="
          absolute
          bottom-24
          left-20
          w-24
          h-24
          text-yellow-500/10
        "
      />

      <Gamepad2
        className="
          absolute
          bottom-32
          right-10
          w-24
          h-24
          text-fuchsia-500/10
        "
      />

      <Music4
        className="
          absolute
          top-1/2
          right-1/3
          w-20
          h-20
          text-purple-500/10
        "
      />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="bg-purple-700/30 text-purple-300 px-4 py-2 rounded-full text-sm">
              IPTV Premium Indonesia
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold mt-6 leading-tight">
              Nonton TV, Film &
              <span className="text-fuchsia-500"> Series Premium</span>
            </h1>

            <p className="text-gray-300 text-lg mt-6">
              Nikmati ribuan channel TV premium, film blockbuster,
              serial terbaru, olahraga favorit, dan tayangan internasional
              dalam satu aplikasi.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#harga"
                className="bg-fuchsia-600 hover:bg-fuchsia-500 px-8 py-4 rounded-xl font-semibold"
              >
                Langganan Sekarang
              </a>

              <a
                href="#features"
                className="border border-purple-500 px-8 py-4 rounded-xl"
              >
                Pelajari Lebih Lanjut
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 relative">
              <img
                src="/logo.jpeg"
                alt="BOBYpiss Premium TV"
                className="
                  w-72
                  lg:w-80

                  rounded-2xl
                "
              />
          

            <a
              href="https://www.mediafire.com/file/8lb2ujpjh0njajk/BOBYpiss_TV.apk/file"
              className="
                bg-gradient-to-r
                from-fuchsia-600
                to-purple-600

                px-8
                py-4

                rounded-xl

                font-bold

                shadow-lg

                hover:scale-105
                transition
              "
            >
              📥 Download APK
            </a>
          </div>
        </div>
        </div>
      </section>
  );
}
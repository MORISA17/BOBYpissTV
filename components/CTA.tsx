import { steps } from "@/data/steps";
import { FaWhatsapp } from "react-icons/fa";
export default function CTA() {
  return (
    <section className="container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-purple-900 to-fuchsia-900 rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold">
            Siap Menonton Tanpa Batas?
          </h2>

          <p className="text-gray-200 mt-4">
            Mulai berlangganan BOBYpiss Premium TV sekarang juga.
          </p>

          <a
            href="https://wa.me/6281381836963?text=Halo admin, saya ingin berlangganan"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-3
              mt-8
              bg-white
              text-black
              px-8
              py-4
              rounded-xl
              font-bold
              hover:scale-105
              transition-all
            "
          >
            <FaWhatsapp
              size={24}
              className="text-green-500"
            />
            Hubungi Admin
          </a>
        </div>
      </section>
  );
}
import Image from "next/image";
import BlurText from "@/components/ui/BlurText";

const partners = [
  { name: "FirstRand", src: "/about/partners/firstrand.png", w: 462, h: 222 },
  { name: "MobileDrive", src: "/about/partners/mobiledrive.png", w: 645, h: 150 },
  { name: "Copper Chimney", src: "/about/partners/copper-chimney.png", w: 498, h: 264 },
  { name: "Adecco", src: "/about/partners/adecco.png", w: 465, h: 261 },
  { name: "HTPC", src: "/about/partners/htpc.png", w: 345, h: 345 },
  { name: "Hansa Group", src: "/about/partners/hansa-group.png", w: 720, h: 186 },
  { name: "Decor", src: "/about/partners/decor.png", w: 471, h: 324 },
  { name: "Hallmark Services", src: "/about/partners/hallmark-services.png", w: 471, h: 363 },
  { name: "L.I.F.E Group", src: "/about/partners/life-group.png", w: 624, h: 375 },
  { name: "Greaves Technologies", src: "/about/partners/greaves-technologies.png", w: 804, h: 327 },
  { name: "Panbulk", src: "/about/partners/panbulk.png", w: 603, h: 252 },
  { name: "Marelli", src: "/about/partners/marelli.png", w: 474, h: 324 },
  { name: "Digitalks", src: "/about/partners/digitalks.png", w: 732, h: 159 },
  { name: "Unnati", src: "/about/partners/unnati.png", w: 765, h: 384 },
  { name: "Samarthan", src: "/about/partners/samarthan.png", w: 624, h: 273 },
  { name: "PRIA", src: "/about/partners/pria.png", w: 648, h: 420 },
  { name: "CYSD", src: "/about/partners/cysd.png", w: 600, h: 300 },
  { name: "Tianu", src: "/about/partners/tianu.png", w: 618, h: 225 },
  { name: "K Hospitality", src: "/about/partners/k-hospitality.png", w: 681, h: 213 },
  { name: "SCOPE", src: "/about/partners/scope.png", w: 189, h: 243 },
  { name: "Cozentus", src: "/about/partners/cozentus.png", w: 636, h: 111 },
  { name: "ANI Pharmaceuticals", src: "/about/partners/ani-pharmaceuticals.png", w: 375, h: 168 },
  { name: "iValue", src: "/about/partners/ivalue.png", w: 510, h: 117 },
];

export default function PartnersMarquee({
  eyebrow = "TRUSTED BY INDUSTRY LEADERS",
  title = "Building Partnerships That\nDrive Impact",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="w-full bg-[#F7F6F3] py-14 sm:py-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 text-center">
        <p className="inline-flex items-center gap-2 text-brand-orange font-geist-mono text-xs sm:text-sm font-semibold tracking-tight uppercase mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(248,114,12,0.55)]" />
          {eyebrow}
        </p>
        <BlurText
          as="h2"
          delay={20}
          text={title}
          className="text-[#254F5F] font-sora text-[28px] sm:text-4xl lg:text-[46px] font-normal tracking-[-0.035em] leading-[1.12] lg:whitespace-pre-line"
        />
      </div>

      <div
        className="mt-10 sm:mt-20 overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
        role="group"
        aria-label="Our partners"
      >
        <div className="flex items-center w-max animate-marquee">
          {[false, true].map((isDuplicate) => (
            <ul
              key={String(isDuplicate)}
              aria-hidden={isDuplicate || undefined}
              className="flex items-center flex-none gap-12 sm:gap-20 pr-12 sm:pr-20 m-0 p-0 list-none"
            >
              {partners.map(({ name, src, w, h }) => (
                <li
                  key={name}
                  className="flex h-16 sm:h-20 w-32 sm:w-40 items-center justify-center shrink-0"
                >
                  <Image
                    src={src}
                    alt={isDuplicate ? "" : name}
                    width={w}
                    height={h}
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

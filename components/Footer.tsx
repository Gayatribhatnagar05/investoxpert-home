import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black px-5 py-12 text-white md:px-12 lg:px-[100px]">
      <div className="mx-auto grid max-w-[1000px] gap-8 text-xs md:grid-cols-[1.5fr_1.5fr_1fr_1fr]">
        <div>
          <Image src="/images/logo.svg" alt="InvestoXpert" width={110} height={46} />
          <p className="mt-4 max-w-xs text-[11px] leading-relaxed text-white/80">
            InvestoXpert is one of the fastest growing companies in real estate
            arena offering comprehensive real estate solutions to fulfill
            myriad requirements of customers.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Contact Us</h3>
          <p className="mt-3 text-white/80">
            C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)
          </p>
          <p className="mt-3">CALL US: 9880083870</p>
          <p className="mt-3">MAIL US: info@investoxpert.com</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Contact Us</h3>
          <ul className="mt-3 space-y-3 text-white/80">
            <li><a href="#">Home</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Resources</h3>
          <ul className="mt-3 space-y-3 text-white/80">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
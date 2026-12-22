import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 md:px-12 lg:px-[100px] lg:py-7">
      <Image
        src="/images/logo.svg"
        alt="InvestoXpert"
        width={142}
        height={60}
        priority
      />
      <a
        href="#contact"
        className="rounded-full bg-white px-6 py-2.5 text-xs font-medium text-black"
      >
        Contact Us
      </a>
    </nav>
  );
}
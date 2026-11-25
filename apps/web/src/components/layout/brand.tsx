import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="DIN Summit home">
      <Image
        src="/images/din-logo.png"
        alt="DIN Summit — Decarbonizing Infrastructure in Nigeria"
        width={2172}
        height={724}
        sizes="(max-width: 480px) 180px, 280px"
        className="brand__logo"
      />
    </Link>
  );
}

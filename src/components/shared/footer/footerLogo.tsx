import Image from "next/image";
import Link from "next/link";

export default function FooterLogo() {
  return (
    <Link href="/" style={{ display: "inline-block" }}>
      <Image
        src="/cardinar-logo.png"
        alt="Cardinar"
        width={140}
        height={40}
        style={{ objectFit: "contain" }}
      />
    </Link>
  );
}
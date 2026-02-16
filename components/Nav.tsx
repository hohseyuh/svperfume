import Image from 'next/image';
import Link from 'next/link';

export default function Nav() {
  return (
    <nav>
      <Link href="/" className="navLogo" aria-label="SV PERFUME Home">
        <Image
          src="/logo.svg"
          alt="SV PERFUME"
          width={140}
          height={35}
          style={{ height: 35, width: 'auto', objectFit: 'contain' }}
        />
      </Link>
      <div className="navLinks">
        <Link href="/#collection">Kolleksiya</Link>
        <Link href="/#contact">Əlaqə</Link>
      </div>
    </nav>
  );
}

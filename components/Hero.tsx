import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero">
      <Image
        src="/mark.svg"
        alt="SV Mark"
        className="heroMark"
        width={88}
        height={88}
      />
      <h1 className="heroTitle">SEÇİLƏNLƏR ÜÇÜN</h1>
      <p className="heroSubtitle">by Sabuhi Valiev</p>
      <div className="heroLine" aria-hidden />
    </section>
  );
}

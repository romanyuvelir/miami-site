import Image from 'next/image'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-image">
        {/* image from public/images/hero.jpg */}
        <Image src="/images/hero.jpg" alt="Hero" fill style={{ objectFit: 'cover' }} priority />
      </div>
      <div className="hero-overlay">
        <h1>Miami<br/>Condo Kings</h1>
      </div>
    </section>
  )
}

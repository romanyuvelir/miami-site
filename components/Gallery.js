import Image from 'next/image'

export default function Gallery() {
  const items = [1,2,3,4,5,6]
  return (
    <section className="gallery container">
      <h2>Gallery</h2>
      <div className="gallery-grid">
        {items.map(i => (
          <div key={i} className="gallery-item">
            <Image src={`/images/gallery${i}.jpg`} alt={`Gallery ${i}`} width={400} height={250} />
          </div>
        ))}
      </div>
    </section>
  )
}

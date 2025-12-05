import Image from 'next/image'

export default function Testimonials() {
  const people = [
    {name:'Linda Johnson', img:'/images/test1.png'},
    {name:'Rachel Timmons', img:'/images/test2.png'},
    {name:'Max Henry', img:'/images/test3.png'}
  ]
  return (
    <section className="testimonials container">
      <h2>Testimonials</h2>
      <div className="test-grid">
        {people.map((p, idx) => (
          <div className="test-item" key={idx}>
            <div className="avatar">
              <Image src={p.img} alt={p.name} width={80} height={80} style={{ borderRadius: '50%' }} />
            </div>
            <h3>{p.name}</h3>
            <p>Excellent service, very professional and responsive.</p>
          </div>
        ))}
      </div>
    </section>
  )
}

import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-img">
        <Image src="/images/footer.jpg" alt="Footer" fill style={{ objectFit: 'cover' }} />
      </div>
      <div className="footer-copy">Miami Condo Kings © {new Date().getFullYear()}</div>
    </footer>
  )
}

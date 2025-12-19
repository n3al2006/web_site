export default function SocialShare({ url, title }) {
  const compartir = () => {
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {})
    }
  }
  return (
    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
      <button className="btn" onClick={compartir}>Compartir</button>
    </div>
  )
}

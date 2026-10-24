export default function Avatar({ initials, size = 'normal' }) {
  return <span className={`avatar avatar-${size}`} aria-hidden="true">{initials}</span>
}

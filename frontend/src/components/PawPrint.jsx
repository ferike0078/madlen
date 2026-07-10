function PawPrint({ style }) {
  return (
    <svg className="paw" style={style} viewBox="0 0 100 100" aria-hidden="true">
      <path fill="#4A3436" d="M50 55c14 0 26 12 26 24s-10 16-26 16-26-4-26-16 12-24 26-24z" />
      <circle fill="#4A3436" cx="28" cy="30" r="9" />
      <circle fill="#4A3436" cx="50" cy="18" r="9" />
      <circle fill="#4A3436" cx="72" cy="30" r="9" />
      <circle fill="#4A3436" cx="80" cy="52" r="9" />
    </svg>
  )
}

export default PawPrint

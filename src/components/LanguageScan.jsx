const languages = [
  {
    name: 'JavaScript',
    icon: <>
      <rect x="2" y="2" width="36" height="36" rx="5" fill="#f7df1e" />
      <text x="35" y="33" fontFamily="Arial, sans-serif" fontSize="21" fontWeight="bold" textAnchor="end" fill="#151515">JS</text>
    </>
  },
  {
    name: 'Python',
    icon: [0, 180].map(angle => (
      <g key={angle} transform={`rotate(${angle} 20 20)`}>
        <path fill={angle ? '#ffda56' : '#52a6e7'}
          d="M20 2Q11 2 11 7V11H20V13H7Q2 13 2 21Q2 28 7 28H9V25Q9 19 15 19H24Q29 19 29 14V7Q29 2 20 2Z" />
        <circle cx="15.5" cy="6.7" r="1.65" fill="#0b1a16" />
      </g>
    ))
  },
  {
    name: 'C',
    icon: <>
      <path fill="#83bcff" d="M20 1 37 10.5V29.5L20 39 3 29.5V10.5Z" />
      <path fill="#2563b1" d="M3 29.5 37 10.5V29.5L20 39Z" />
      <path d="M28 15a9.5 9.5 0 1 0 0 10" stroke="white" strokeWidth="5" fill="none" />
    </>
  },
  {
    name: 'Bash',
    icon: <g stroke="#66ecaf" strokeWidth="2.6" fill="none" strokeLinejoin="round">
      <rect x="2" y="5" width="36" height="30" rx="6" />
      <path d="m10 14 7 6-7 6M20 26h10" />
    </g>
  }
];

export default function LanguageScan() {
  return (
    <span className="scan-icons" aria-hidden="true">
      {languages.map(({ name, icon }) => (
        <span className="scan-icon" key={name}>
          <svg viewBox="0 0 40 40">{icon}</svg>
          <span>{name}</span>
        </span>
      ))}
    </span>
  );
}

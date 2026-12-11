export default function WauLogo({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Upper wau bulan wing silhouette */}
      <path
        d="M20 3.5L34.5 14.5C29.5 17.5 25.5 21.5 24 27.5C22.4 26.2 21.1 25.5 20 25.5C18.9 25.5 17.6 26.2 16 27.5C14.5 21.5 10.5 17.5 5.5 14.5L20 3.5Z"
        stroke="#EEFBF5"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Inner geometric diamond spine */}
      <path
        d="M20 8.5L27 15.5L20 22.5L13 15.5L20 8.5Z"
        fill="#F5C400"
      />
      {/* Red wau bulan crescent tail */}
      <path
        d="M12.5 32.5C15 29.8 17.5 28.6 20 28.6C22.5 28.6 25 29.8 27.5 32.5C25 35.6 22.5 37 20 37C17.5 37 15 35.6 12.5 32.5Z"
        fill="#B4182D"
      />
    </svg>
  );
}

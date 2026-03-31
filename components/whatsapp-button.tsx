'use client'

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/541164422571"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:bg-[#1ebe57] transition-colors duration-200 hover:scale-105 active:scale-95"
      style={{ transition: 'background-color 0.2s, transform 0.15s' }}
    >
      {/* WhatsApp official logo */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width="28"
        height="28"
        aria-hidden="true"
      >
        <path
          fill="white"
          d="M24 4C13 4 4 13 4 24c0 3.6.9 7 2.6 10L4 44l10.3-2.7C17.1 43.1 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4z"
        />
        <path
          fill="#25D366"
          d="M35 28.3c-.5-.3-3-1.5-3.5-1.7-.5-.2-.8-.3-1.1.2-.3.5-1.3 1.7-1.6 2-.3.3-.6.4-1.1.1-3-1.5-5-2.7-7-6.1-.5-.9.5-.8 1.5-2.8.2-.4 0-.7-.1-.9-.1-.2-1.1-2.7-1.5-3.7-.4-1-.8-.8-1.1-.8-.3 0-.6 0-.9 0-.3 0-.8.1-1.3.6-.5.5-1.8 1.7-1.8 4.2s1.8 4.9 2.1 5.2c.3.3 3.5 5.4 8.5 7.5 3.2 1.4 4.4 1.5 6 1.2 1-.1 3-1.2 3.4-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.4-.3-.9-.5z"
        />
      </svg>
    </a>
  )
}

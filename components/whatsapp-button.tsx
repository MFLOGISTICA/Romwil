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
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="white"
        aria-hidden="true"
      >
        <path d="M16 .8C7.6.8.8 7.6.8 16c0 2.7.7 5.2 1.9 7.4L.8 31.2l7.9-2.1c2.1 1.1 4.5 1.7 7 1.7 8.4 0 15.2-6.8 15.2-15.2S24.4.8 16 .8zm0 27.8c-2.3 0-4.5-.6-6.5-1.7l-.5-.3-4.7 1.2 1.3-4.6-.3-.5C4.1 20.5 3.5 18.3 3.5 16 3.5 9.2 9.2 3.5 16 3.5S28.5 9.2 28.5 16 22.8 28.6 16 28.6zm8.3-11.1c-.5-.2-2.8-1.4-3.2-1.5-.4-.1-.7-.2-1 .2-.3.4-1.2 1.5-1.5 1.8-.3.3-.5.4-1 .1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.3-2.7-2.6-3.2-.3-.5 0-.7.2-.9l.6-.7c.2-.2.2-.4.3-.7.1-.3 0-.5-.1-.7-.1-.2-1-2.4-1.4-3.3-.4-.8-.7-.7-1-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.5 1.4-1.5 3.4s1.5 4 1.7 4.3c.2.3 3 4.5 7.2 6.4 4.2 1.8 4.2 1.2 5 1.1.8-.1 2.8-1.1 3.2-2.2.4-1.1.4-2 .3-2.2-.3-.2-.6-.2-1-.4z" />
      </svg>
    </a>
  )
}

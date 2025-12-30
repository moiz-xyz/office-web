const AnnouncementBar = () => {
  const texts = [
    "Looking for scalable digital solutions? Let's talk!",
    "Email us on hello@nexacorex.com or Whatsapp us on +92 334 3920763",
  ]

  return (
    <div className="w-full bg-[var(--black)] text-[var(--white)] font-cabin py-1.5 md:py-2 z-50 relative overflow-hidden">
      {/* Desktop View - Typing Animation */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-center">
            <p className="text-center text-[0.8125rem] font-medium leading-relaxed uppercase tracking-wide">
              <span className="typing-container">
                <span className="typing-text-wrapper typing-text-1">
                  <span className="typing-text">{texts[0]}</span>
                  <span className="typing-cursor"></span>
                </span>
                <span className="typing-text-wrapper typing-text-2">
                  <span className="typing-text">{texts[1]}</span>
                  <span className="typing-cursor"></span>
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Mobile View - Sliding Loop */}
      <div className="md:hidden">
        <div className="sliding-text-container">
          <div className="sliding-text-wrapper">
            {texts.map((text, index) => (
              <span key={index} className="sliding-text">
                {text}
              </span>
            ))}
            {texts.map((text, index) => (
              <span key={`dup-${index}`} className="sliding-text">
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnnouncementBar

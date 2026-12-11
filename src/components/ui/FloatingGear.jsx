import { useEffect, useState } from 'react'
import '../../styles/floating-gear.css'
import { useLanguage } from '../../hooks/useLanguage.js'
import { translations } from '../../data/translations.js'
import { colorPresets } from '../../data/colorPresets.js'

const defaultColor = '#ff4935'

function FloatingGear() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const copy = translations[language].settings
  const [selectedColor, setSelectedColor] = useState(() => {
    try {
      return window.localStorage.getItem('portfolio-accent') || defaultColor
    } catch {
      return defaultColor
    }
  })

  useEffect(() => {
    document.documentElement.style.setProperty('--portfolio-accent', selectedColor)
    try {
      window.localStorage.setItem('portfolio-accent', selectedColor)
    } catch {
      return
    }
  }, [selectedColor])

  useEffect(() => {
    if (!isOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return (
    <div className={isOpen ? 'floating-settings is-open' : 'floating-settings'}>
      <button
        className='floating-gear'
        type='button'
        aria-label={isOpen ? copy.close : copy.open}
        aria-expanded={isOpen}
        aria-controls='floating-settings-panel'
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
          <path d='M19.14 12.94a7.43 7.43 0 0 0 .05-.94 7.43 7.43 0 0 0-.05-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.61-.22l-2.39.96a7.2 7.2 0 0 0-1.63-.94l-.36-2.54a.49.49 0 0 0-.49-.42h-3.84a.49.49 0 0 0-.49.42L9.2 5.36c-.59.23-1.14.55-1.63.94l-2.39-.96a.5.5 0 0 0-.61.22L2.65 8.88a.5.5 0 0 0 .12.64L4.8 11.1a7.43 7.43 0 0 0-.05.94c0 .32.02.63.05.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .61.22l2.39-.96c.49.39 1.04.71 1.63.94l.36 2.54a.49.49 0 0 0 .49.42h3.84a.49.49 0 0 0 .49-.42l.36-2.54c.59-.23 1.14-.55 1.63-.94l2.39.96a.5.5 0 0 0 .61-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z' />
        </svg>
      </button>

      <aside
        className='floating-settings-panel'
        id='floating-settings-panel'
        aria-label={copy.panelLabel}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <h2>{copy.colorHeading}</h2>
        <div
          className='floating-color-grid'
          role='group'
          aria-label={copy.chooseColor}
        >
          {colorPresets.map(({ nameId, nameEn, value }) => (
            <button
              className={selectedColor === value ? 'floating-color is-selected' : 'floating-color'}
              type='button'
              key={value}
              style={{ '--swatch-color': value }}
              aria-label={language === 'id' ? 'Warna ' + nameId : nameEn + ' color'}
              aria-pressed={selectedColor === value}
              onClick={() => setSelectedColor(value)}
            />
          ))}
        </div>
        <div className='floating-language'>
          <p>{copy.language}</p>
          <div
            className='floating-language-options'
            role='group'
            aria-label={copy.chooseLanguage}
          >
            <button
              className={language === 'id' ? 'is-selected' : ''}
              type='button'
              aria-pressed={language === 'id'}
              onClick={() => setLanguage('id')}
            >
              Indonesia
            </button>
            <button
              className={language === 'en' ? 'is-selected' : ''}
              type='button'
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}

export default FloatingGear

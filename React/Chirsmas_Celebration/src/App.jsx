import { useEffect, useRef, useState } from 'react'
import Navbar from './Component/Navbar'
import './App.css'

const APP_PASSWORD = 'jesus333'
const photos = Array.from(
  { length: 34 },
  (_, index) => `/images/celebration-photo-${String(index + 1).padStart(2, '0')}.jpeg`,
)
const photoLayouts = [
  'photo-feature',
  'photo-tall',
  'photo-wide',
  'photo-regular',
  'photo-tall',
  'photo-regular',
  'photo-wide',
  'photo-feature',
  'photo-regular',
  'photo-tall',
  'photo-wide',
  'photo-regular',
]

const celebrationDays = [
  {
    label: 'Day One',
    shortDescription: 'The happy beginning',
    description: 'The first smiles, warm welcomes, and little moments that brought everyone together.',
    photos: photos.slice(0, 12),
  },
  {
    label: 'Day Two',
    shortDescription: 'More moments together',
    description: 'Another day of laughter, shared memories, and enjoying the celebration together.',
    photos: photos.slice(12, 23),
  },
  {
    label: 'Day Three',
    shortDescription: 'A lovely finale',
    description: 'One last day to celebrate, revisit the best moments, and keep the memories close.',
    photos: photos.slice(23),
    video: '/images/celebration-video.mp4',
  },
]

const App = () => {
  const [password, setPassword] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [activeDay, setActiveDay] = useState(0)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null)
  const touchStartX = useRef(null)
  const currentDay = celebrationDays[activeDay]

  const openPhoto = (photo) => setSelectedPhotoIndex(photos.indexOf(photo))
  const showPreviousPhoto = () => {
    setSelectedPhotoIndex((index) => (
      index === null ? null : (index - 1 + photos.length) % photos.length
    ))
  }
  const showNextPhoto = () => {
    setSelectedPhotoIndex((index) => (
      index === null ? null : (index + 1) % photos.length
    ))
  }

  useEffect(() => {
    if (selectedPhotoIndex === null) return undefined

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedPhotoIndex(null)
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPreviousPhoto()
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNextPhoto()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [selectedPhotoIndex])

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return

    const swipeDistance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(swipeDistance) < 50) return

    if (swipeDistance < 0) showNextPhoto()
    else showPreviousPhoto()
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (password === APP_PASSWORD) {
      setIsUnlocked(true)
      setPassword('')
      return
    }

    setHasError(true)
  }

  if (!isUnlocked) {
    return (
      <main className='flex min-h-screen items-center justify-center bg-stone-100 px-5'>
        <form
          onSubmit={handleSubmit}
          className='w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg'
        >
          <h1 className='mb-2 text-2xl font-semibold text-emerald-900'>Enter password</h1>
          <p className='mb-6 text-sm text-stone-600'>Enter the password to open this project.</p>
          <label htmlFor='app-password' className='mb-2 block text-sm font-medium text-stone-700'>
            Password
          </label>
          <input
            id='app-password'
            type='password'
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setHasError(false)
            }}
            autoComplete='current-password'
            required
            className='w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20'
            aria-invalid={hasError}
            aria-describedby={hasError ? 'password-error' : undefined}
          />
          {hasError && (
            <p id='password-error' role='alert' className='mt-2 text-sm text-red-700'>
              Incorrect password. Please try again.
            </p>
          )}
          <button
            type='submit'
            className='mt-5 w-full rounded-lg bg-emerald-800 px-4 py-3 font-medium text-white hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2'
          >
            Open project
          </button>
        </form>
      </main>
    )
  }

  return (
    <div className='celebration'>
      <Navbar />

      <main id='home'>
        <section className='hero'>
          <span className='snow snow-one' aria-hidden='true' />
          <span className='snow snow-two' aria-hidden='true' />
          <span className='christmas-tree tree-left' aria-hidden='true'>🎄</span>
          <span className='christmas-tree tree-center' aria-hidden='true'>🎄</span>
          <span className='floating-star star-one' aria-hidden='true'>✦</span>
          <span className='floating-star star-two' aria-hidden='true'>✧</span>
          <span className='snowflake snowflake-one' aria-hidden='true'>❄</span>
          <span className='snowflake snowflake-two' aria-hidden='true'>❄</span>
          <div className='hero-copy'>
            <p className='eyebrow'><span />A CHRISTMAS CELEBRATION TO REMEMBER</p>
            <h1>Three days,<strong>Christmas magic.</strong></h1>
            <p className='hero-text'>
              Three days filled with special moments, captured in photos and video. Choose a day
              below to explore every memory.
            </p>
            <a className='explore-button' href='#memories'>
              Explore the memories <b>↓</b>
            </a>
          </div>
          <button
            className='reel'
            type='button'
            onClick={() => openPhoto(photos[0])}
            aria-label='View celebration photo'
          >
            <img src={photos[0]} alt='A moment from the celebration' />
            <span className='reel-frame' />
            <span className='reel-tag'><i>3D</i> A little celebration</span>
          </button>
        </section>

        <section className='days-section' id='memories'>
          <div className='section-heading'>
            <p>MEMORIES IN EVERY MOMENT</p>
            <h2>Three days together</h2>
          </div>
          <div className='day-tabs' role='tablist' aria-label='Celebration days'>
            {celebrationDays.map((day, index) => (
              <button
                className={`day-card${activeDay === index ? ' active' : ''}`}
                type='button'
                role='tab'
                aria-selected={activeDay === index}
                aria-controls='day-moments'
                key={day.label}
                onClick={() => setActiveDay(index)}
              >
                <span className='day-number'>0{index + 1}</span>
                <span className='day-icon' aria-hidden='true'>{['✦', '✧', '♥'][index]}</span>
                <span className='day-info'>
                  <small>DAY 0{index + 1}</small>
                  <strong>{day.label}</strong>
                  <span>{day.shortDescription}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className='moments' id='day-moments' role='tabpanel'>
          <div className='moment-title'>
            <div>
              <p>DAY 0{activeDay + 1} · {currentDay.photos.length} PHOTOS{currentDay.video ? ' · 1 VIDEO' : ''}</p>
              <h2>{currentDay.label} moments</h2>
            </div>
            <p>{currentDay.description} Select a photo to view it up close.</p>
          </div>
          <div className='photo-grid'>
            {currentDay.photos.map((photo, index) => {
              const photoIndex = photos.indexOf(photo)
              return (
                <button
                  className={`photo-card ${photoLayouts[photoIndex % photoLayouts.length]}`}
                  type='button'
                  key={photo}
                  onClick={() => openPhoto(photo)}
                  aria-label={`View ${currentDay.label} photo ${index + 1}`}
                >
                  <img src={photo} alt={`${currentDay.label} celebration memory ${index + 1}`} loading='lazy' />
                  <span>Memory {String(index + 1).padStart(2, '0')}</span>
                </button>
              )
            })}
            {currentDay.video && (
              <div className='photo-card video-card'>
                <video controls preload='metadata' playsInline aria-label='Celebration video'>
                  <source src={currentDay.video} type='video/mp4' />
                  Your browser does not support video playback.
                </video>
                <span>Celebration video</span>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer>
        <span>Merry Christmas — three days of memories to keep.</span>
        <b>✦</b>
      </footer>

      {selectedPhotoIndex !== null && (
        <div
          className='lightbox'
          role='dialog'
          aria-modal='true'
          aria-label='Celebration photo gallery'
          onClick={() => setSelectedPhotoIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <span className='viewer-snow viewer-snow-one' aria-hidden='true'>❄</span>
          <span className='viewer-snow viewer-snow-two' aria-hidden='true'>❄</span>
          <span className='viewer-snow viewer-snow-three' aria-hidden='true'>❄</span>
          <span className='viewer-star viewer-star-one' aria-hidden='true'>✦</span>
          <span className='viewer-star viewer-star-two' aria-hidden='true'>✧</span>
          <button
            className='close-lightbox'
            type='button'
            onClick={() => setSelectedPhotoIndex(null)}
            aria-label='Close photo'
          >
            ×
          </button>
          <button
            className='gallery-arrow previous-photo'
            type='button'
            onClick={(event) => {
              event.stopPropagation()
              showPreviousPhoto()
            }}
            aria-label='Previous photo'
          >
            ‹
          </button>
          <img
            src={photos[selectedPhotoIndex]}
            alt={`Celebration photo ${selectedPhotoIndex + 1} of ${photos.length}`}
            onClick={(event) => event.stopPropagation()}
          />
          <p className='lightbox-counter' aria-live='polite'>
            {selectedPhotoIndex + 1} / {photos.length}
          </p>
          <button
            className='gallery-arrow next-photo'
            type='button'
            onClick={(event) => {
              event.stopPropagation()
              showNextPhoto()
            }}
            aria-label='Next photo'
          >
            ›
          </button>
        </div>
      )}
    </div>
  )
}

export default App

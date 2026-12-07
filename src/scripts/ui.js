function initNav() {
  const nav = document.querySelector('[data-nav]')
  if (!nav) return
  const toggle = nav.querySelector('[data-nav-toggle]')

  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 60)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open')
    toggle.classList.toggle('hamburger-open', open)
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    document.body.style.overflow = open ? 'hidden' : ''
  })
}

function initFaq() {
  document.querySelectorAll('[data-faq]').forEach((root) => {
    const items = [...root.querySelectorAll('[data-faq-item]')]
    const setOpen = (index) => {
      items.forEach((item, i) => {
        const open = i === index
        item.dataset.open = open ? 'true' : 'false'
        item.querySelector('button')?.setAttribute('aria-expanded', open ? 'true' : 'false')
      })
    }
    items.forEach((item, i) => {
      item.querySelector('button')?.addEventListener('click', () => {
        setOpen(item.dataset.open === 'true' ? -1 : i)
      })
    })
  })
}

function initCarousel() {
  const root = document.querySelector('[data-carousel]')
  if (!root) return
  const slides = [...root.querySelectorAll('[data-slide]')]
  const dots = [...root.querySelectorAll('[data-dot]')]
  if (!slides.length) return

  const show = (index) => {
    const active = ((index % slides.length) + slides.length) % slides.length
    root.dataset.index = String(active)
    slides.forEach((slide, i) => {
      const on = i === active
      slide.classList.toggle('opacity-100', on)
      slide.classList.toggle('translate-y-0', on)
      slide.classList.toggle('opacity-0', !on)
      slide.classList.toggle('translate-y-6', !on)
      slide.classList.toggle('pointer-events-none', !on)
    })
    dots.forEach((dot, i) => {
      const on = i === active
      dot.classList.toggle('w-6', on)
      dot.classList.toggle('bg-sage-500', on)
      dot.classList.toggle('w-1.5', !on)
      dot.classList.toggle('bg-sage-300', !on)
    })
  }

  let timer
  const start = () => {
    clearInterval(timer)
    timer = setInterval(() => show(Number(root.dataset.index || 0) + 1), 6000)
  }
  root.addEventListener('mouseenter', () => clearInterval(timer))
  root.addEventListener('mouseleave', start)
  root.querySelector('[data-prev]')?.addEventListener('click', () => {
    show(Number(root.dataset.index || 0) - 1)
    start()
  })
  root.querySelector('[data-next]')?.addEventListener('click', () => {
    show(Number(root.dataset.index || 0) + 1)
    start()
  })
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      show(i)
      start()
    })
  })

  show(0)
  start()
}

initNav()
initFaq()
initCarousel()

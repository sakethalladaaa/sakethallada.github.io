const root = document.documentElement
const theme = document.querySelector('#theme')
const preference = matchMedia('(prefers-color-scheme: dark)')
const header = document.querySelector('.mast')
const story = document.querySelector('.story')

function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : preference.matches
  theme.setAttribute('aria-checked', String(dark))
}
theme.addEventListener('click', () => {
  root.dataset.theme = theme.getAttribute('aria-checked') === 'true' ? 'light' : 'dark'
  try { localStorage.setItem('reading-theme',root.dataset.theme) } catch {}
  syncTheme()
})
preference.addEventListener?.('change',syncTheme)
window.addEventListener('storage', event => {
  if (event.key !== 'reading-theme') return
  if (['light','dark'].includes(event.newValue)) root.dataset.theme = event.newValue
  else delete root.dataset.theme
  syncTheme()
})
syncTheme()

function initReader() {
  const bar = document.querySelector('.progress')
  const toc = document.querySelector('.contents details')
  const outline = Array.from(document.querySelectorAll('.contents a'), link => ({
    link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
  }))
  const mobile = matchMedia('(max-width:59rem)')
  if (toc) {
    const adapt = () => { toc.open = !mobile.matches }
    adapt()
    mobile.addEventListener?.('change',adapt)
    toc.addEventListener('click',event => {
      if (mobile.matches && event.target.closest('a') && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
        toc.open = false
      }
    })
  }

  let active, queued = false
  function measure() {
    queued = false
    const top = header.getBoundingClientRect().bottom
    const rect = story.getBoundingClientRect()
    const distance = rect.height - (innerHeight - top)
    const done = rect.bottom <= innerHeight + 1
    const fraction = done ? 1 : Math.max(0, (top - rect.top) / Math.max(distance,1))
    const line = top + Math.min(85, (innerHeight - top)*.2)
    let section
    for (const item of outline) {
      if (!done && item.heading.getBoundingClientRect().top > line) break
      section = item
    }
    bar.value = Math.round(1000 * fraction) / 10
    if (active !== section) {
      active?.link.removeAttribute('aria-current')
      section?.link.setAttribute('aria-current','location')
      active = section
    }
  }
  function queue() {
    if (queued) return
    queued = true
    requestAnimationFrame(measure)
  }
  window.addEventListener('scroll',queue,{passive:true})
  window.addEventListener('resize',queue)
  window.addEventListener('pageshow',queue)
  const resize = new ResizeObserver(queue)
  resize.observe(story)
  resize.observe(document.querySelector('.title'))
  if(toc) resize.observe(toc)

  // Wait for the actual font metrics before aligning a fresh deep link.
  // Restored history entries keep the browser's own scroll position.
  const original = location.hash
  const initial = outline.find(item => item.link.hash === original)?.heading ||
    Array.from(story.querySelectorAll('h3[id]')).find(el => '#'+el.id === original)
  if (initial && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    const cancel = new AbortController()
    const stop = () => cancel.abort()
    for (const name of ['wheel','pointerdown','keydown','touchstart']) {
      window.addEventListener(name,stop,{signal:cancel.signal,passive:true})
    }
    document.fonts.ready.then(() => {
      if (!cancel.signal.aborted && location.hash === original) initial.scrollIntoView({block:'start'})
      stop()
      queue()
    })
  }
  measure()
}

function initGuide() {
  const choices = Array.from(document.querySelectorAll('.choices button'))
  const answers = document.querySelectorAll('#suggestion span')
  const group = document.querySelector('.choices')
  if (!group) return
  function select(choice) {
    choices.forEach((button,index) => {
      const selected = choice === button
      button.setAttribute('aria-pressed',String(selected))
      if(selected) answers[index].removeAttribute('aria-hidden')
      else answers[index].setAttribute('aria-hidden','true')
    })
  }
  choices.forEach(button => button.addEventListener('click',() => select(button)))
  group.addEventListener('keydown',event => {
    const index = choices.indexOf(event.target)
    const n = choices.length
    const targets = {ArrowRight:(index+1)%n,ArrowLeft:(index+n-1)%n,Home:0,End:n-1}
    const next = choices[targets[event.key]]
    if (!next) return
    event.preventDefault()
    next.focus()
    select(next)
  })
}

function initSharing() {
  const status = document.querySelector('#copy-status')
  const canonical = document.querySelector('link[rel="canonical"]')?.href || location.href.split(/[?#]/)[0]
  let timer, restore, pending = 0
  function reset() {
    clearTimeout(timer)
    restore?.()
    restore = undefined
    status.textContent = ''
  }
  for (const button of document.querySelectorAll('[data-copy]')) {
    const text = button.querySelector('span')
    const label = text.textContent
    const name = button.getAttribute('aria-label')
    const fragment = button.dataset.copy
    const link = canonical + (fragment ? '#'+encodeURIComponent(fragment) : '')
    button.addEventListener('click',async () => {
      const request = ++pending
      reset()
      try {
        await navigator.clipboard.writeText(link)
        if (request !== pending) return
        text.textContent = 'Copied!'
        if (name) button.setAttribute('aria-label','Copied! '+name)
        button.classList.add('copied')
        status.textContent = fragment ? 'Section link copied.' : 'Article link copied.'
        restore = () => {
          text.textContent = label
          if (name) button.setAttribute('aria-label',name)
          button.classList.remove('copied')
        }
        timer = setTimeout(reset,2600)
      } catch {
        if (request !== pending) return
        const box = document.createElement('div')
        box.className = 'manual-copy'
        box.innerHTML = `<label>Automatic copy is unavailable. Copy this link manually.
          <input type="text" readonly spellcheck="false"></label>
          <button type="button">Close</button>`
        const field = box.querySelector('input')
        field.value = link
        button.parentElement.after(box)
        restore = () => box.remove()
        const close = () => { reset(); button.focus() }
        box.querySelector('button').addEventListener('click',close)
        box.addEventListener('keydown',event => { if (event.key==='Escape') close() })
        field.addEventListener('click',() => field.select())
        field.focus()
        field.select()
      }
    })
  }
}

function measureHeader() {
  root.style.setProperty('--mast-height', header.offsetHeight+'px')
}
measureHeader()
new ResizeObserver(measureHeader).observe(header)
if (story) {
  initSharing()
  initGuide()
  initReader()
}

// Allow opening the compiled site's pages directly from a folder.
if (location.protocol === 'file:') {
  for (const link of document.links) {
    const url = new URL(link.href)
    if(url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname+='index.html'
      link.href=url.href
    }
  }
}

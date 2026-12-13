const root = document.documentElement
const theme = document.querySelector('#theme')
const darkPreference = matchMedia('(prefers-color-scheme: dark)')
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : darkPreference.matches
function label() { theme.textContent = dark() ? 'Light mode' : 'Dark mode' }
theme.onclick = () => {
  root.dataset.theme = dark() ? 'light' : 'dark'
  try { localStorage.setItem('reading-theme',root.dataset.theme) } catch {}
  label()
}
darkPreference.addEventListener?.('change',label)
label()
theme.hidden = false

const contents = document.querySelector('.contents details')
if (contents) {
  const narrow = matchMedia('(max-width:59rem)')
  const adapt = () => { contents.open = !narrow.matches }
  narrow.addEventListener?.('change',adapt)
  adapt()
  const entries = Array.from(contents.querySelectorAll('a')).map(link =>
    [link,document.getElementById(decodeURIComponent(link.hash.slice(1)))])
  let last
  function current() {
    const active = entries.filter(([,el]) => el.getBoundingClientRect().top < window.innerHeight * .28).at(-1)?.[0]
    if(active !== last) {
      last?.removeAttribute('aria-current')
      active?.setAttribute('aria-current','location')
      last = active
    }
  }
  window.addEventListener('scroll',current,{passive:true})
  current()
}
// Make the exported pages navigable when opened directly from a folder.
if (location.protocol === 'file:') {
  for (const link of document.links) {
    const url = new URL(link.href)
    if(url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname+='index.html'
      link.href=url.href
    }
  }
}

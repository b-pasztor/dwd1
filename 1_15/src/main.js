import './style.css'

const root = document.documentElement
const toggle = document.querySelector('#theme-toggle')

function applyTheme(theme) {
  root.dataset.theme = theme
  toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode'
}

const saved = localStorage.getItem('theme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
applyTheme(saved ?? (prefersDark ? 'dark' : 'light'))

toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  localStorage.setItem('theme', next)
  applyTheme(next)
})

// VITE_APP_VERSION comes from the environment at build time
// (e.g. a Docker build arg); without it the page shows "dev".
document.querySelector('#app-version').textContent =
  import.meta.env.VITE_APP_VERSION ?? 'dev'

const buildTime = new Date(__BUILD_TIME__)
document.querySelector('#build-time').textContent =
  buildTime.toISOString().slice(0, 16).replace('T', ' ') + ' UTC'

document.querySelector('#year').textContent = new Date().getFullYear()

import { useSyncExternalStore } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'

const year = new Date().getFullYear()

const pages = [
  { hash: '#/', label: 'Home', Page: Home },
  { hash: '#/about', label: 'About', Page: About },
  { hash: '#/contact', label: 'Contact', Page: Contact },
]

// Hash-based routing (#/about) works on any static host without extra setup.
function subscribe(callback) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function getHash() {
  return window.location.hash
}

function App() {
  const hash = useSyncExternalStore(subscribe, getHash)
  const current = pages.find((page) => page.hash === hash) ?? pages[0]

  return (
    <>
      <header className="header">
        <span className="brand">My Website</span>
        <nav>
          {pages.map((page) => (
            <a
              key={page.hash}
              href={page.hash}
              aria-current={page === current ? 'page' : undefined}
            >
              {page.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <current.Page />
      </main>

      <footer className="footer">© {year} My Website</footer>
    </>
  )
}

export default App

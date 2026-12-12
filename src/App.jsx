import { useSyncExternalStore } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import './App.css'

const year = new Date().getFullYear()

// Hash-based routing (#/about) works on any static host without extra setup.
function subscribe(callback) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function getHash() {
  return window.location.hash
}

function App() {
  const isAbout = useSyncExternalStore(subscribe, getHash) === '#/about'

  return (
    <>
      <header className="header">
        <span className="brand">My Website</span>
        <nav>
          <a href="#/" aria-current={isAbout ? undefined : 'page'}>
            Home
          </a>
          <a href="#/about" aria-current={isAbout ? 'page' : undefined}>
            About
          </a>
        </nav>
      </header>

      <main>{isAbout ? <About /> : <Home />}</main>

      <footer className="footer">© {year} My Website</footer>
    </>
  )
}

export default App

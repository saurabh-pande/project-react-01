import './App.css'

const features = [
  { title: 'About', text: 'A short line about who you are and what you do.' },
  { title: 'Services', text: 'A short line about what you offer.' },
  { title: 'Contact', text: 'A short line on how people can reach you.' },
]

const year = new Date().getFullYear()

function App() {
  return (
    <>
      <header className="header">
        <span className="brand">My Website</span>
        <nav>
          <a href="#home">Home</a>
          <a href="#features">About</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <h1>Welcome to my home page</h1>
          <p>This is a simple sample page built with React.</p>
          <a className="button" href="#features">
            Learn more
          </a>
        </section>

        <section id="features" className="features">
          {features.map((feature) => (
            <article className="card" key={feature.title}>
              <h2>{feature.title}</h2>
              <p>{feature.text}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="footer">© {year} My Website</footer>
    </>
  )
}

export default App

import Messages from '../Messages'

const features = [
  { title: 'About', text: 'A short line about who you are and what you do.' },
  { title: 'Services', text: 'A short line about what you offer.' },
  { title: 'Contact', text: 'A short line on how people can reach you.' },
]

function Home() {
  return (
    <>
      <section className="hero">
        <h1>Welcome to my home page</h1>
        <p>This is a simple sample page built with React.</p>
        <a className="button" href="#/about">
          Learn more
        </a>
      </section>

      <section className="features">
        {features.map((feature) => (
          <article className="card" key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>

      <Messages />
    </>
  )
}

export default Home

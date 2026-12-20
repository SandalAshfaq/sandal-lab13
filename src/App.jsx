import './App.css'

function App() {
  const services = [
    {
      icon: '📂',
      name: 'GitHub',
      description: 'Source code management and version control.'
    },
    {
      icon: '⚙️',
      name: 'GitHub Actions',
      description: 'Automatically builds the React application.'
    },
    {
      icon: '🚀',
      name: 'AWS Systems Manager',
      description: 'Deploys the application to the cloud server.'
    },
    {
      icon: '☁️',
      name: 'Amazon EC2',
      description: 'Hosts the application using NGINX.'
    }
  ]

  return (
    <div className="website">
      <nav>
        <h2>☁ CloudFlow</h2>
        <span>Cloud Computing | Lab 13</span>
      </nav>

      <main>
        <section className="hero">
          <span className="tag">AWS CI/CD PROJECT</span>

          <h1>Build. Deploy. Innovate. V2</h1>

          <p>
            A cloud-based application demonstrating automated
            software delivery using AWS CI/CD services.
          </p>

          <a href="#services" className="button">
            Explore Pipeline ↓
          </a>

          <div className="author">
            Developed by Sandal Ashfaq
            <br />
            BS Computer Science | UET Mardan
          </div>
        </section>

        <section id="services" className="services">
          <h2>Our Deployment Pipeline</h2>
          <p>From source code to cloud deployment.</p>

          <div className="grid">
            {services.map((service) => (
              <div className="card" key={service.name}>
                <div className="icon">{service.icon}</div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workflow">
          <h2>How It Works</h2>
          <div className="steps">
            GitHub → GitHub Actions → AWS Systems Manager → EC2
          </div>
          <p>
            Automated integration, faster delivery and
            reliable cloud deployment.
          </p>
        </section>
      </main>

      <footer>
        © 2026 CloudFlow | Sandal Ashfaq | Lab 13
      </footer>
    </div>
  )
}

export default App
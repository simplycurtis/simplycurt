import logo from './assets/logo.svg'
import './normalize.css'
import './App.css'

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={logo} className="logo" />
        </div>
        <div className="name">
          <h1>curtis andrews</h1>
          <h2>user interface engineer</h2>
        </div>
        <div className="history">
          <ul className="hlist">
            <li className="hlist-item">arity</li>
            <li className="hlist-item">c|change</li>
            <li className="hlist-item">the nerdery</li>
            <li className="hlist-item">sherwood group</li>
          </ul>
        </div>
        <div className="social">
          <ul className="hlist">
            <li className="hlist-item"><a href="https://www.linkedin.com/in/curtandrews/" target="_blank">linkedin</a></li>
            <li className="hlist-item"><a href="https://github.com/simplycurtis" target="_blank">github</a></li>
          </ul>
        </div>
      </section>
    </>
  )
}

export default App

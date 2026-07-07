import logo from './assets/logo.svg'
import './normalize.css'
import './App.css'

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" className="logo" x="0px" y="0px" viewBox="0 97.7 1000 504.7" enable-background="new 0 97.7 1000 504.z" xml:space="preserve"><title>CA logo</title><g><path className="logo-a" d="M775.3,97.7L1000,602.3H550.6l52.2-117h217L711.2,241.6L775.3,97.7z M622.7,97.7L398,602.3h128.2L750.8,97.7H622.7z" fill="#edde6f"/><polygon className="logo-c" points="373.4,602.3 425.5,485.3 180.2,485.3 300.7,214.7 546.2,214.7 598.3,97.7 224.7,97.7 0,602.3" fill="#cacaca"/></g></svg>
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

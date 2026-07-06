import './App.css'
import Header from './components/Header'
import Notes from './components/Notes'

function App() {
  return (
    <div className='main'>
      <Header />
      <Notes />

      <footer className="footer">
        Made by Rishabh © 2026
      </footer>
    </div>
  )
}

export default App
import './App.css'
import '../src/assets/css/globals.scss'
import Header from './components/Header'
import Main from './pages/Main'
import ForWhom from './pages/ForWhom'
import Pixelgrade from './pages/Pixelgrade'
import Statistics from './pages/Statistics'
import Explanation from './pages/Explanation'
import MeetCustomers from './pages/MeetCustomers'
import Caring from './pages/Caring'
import Demo from './pages/Demo'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Header/>
      <Main/>
      <ForWhom/>
      <Pixelgrade/>
      <Statistics/>
      <Explanation/>
      <MeetCustomers/>
      <Caring/>
      <Demo/>
      <Footer/>
    </div>
  )
}

export default App

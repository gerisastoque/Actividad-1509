
import './App.css'
import Body1 from './components/Body1'
import Body2 from './components/Body2'
import Body3 from './components/Body3'
import Footer from './components/Footer'
import Header from './components/Header'
import { NameProvider } from './context/nameContex'

function App() {

  return (
    <>
      <NameProvider>
        <Header/>
        <Body1/>
        <Body2/>
        <Body3/>
        <Footer/>
      </NameProvider>
    </>
  )
}

export default App

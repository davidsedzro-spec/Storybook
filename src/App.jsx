import './App.css'
import { Button } from './stories/Button'
import { Header } from './components/Header'
import { Banner } from './components/Banner'
import { About } from './components/About'
import { Primary } from './stories/Button.stories'
import { Secondary } from './stories/Button.stories'
import { Medium, Large, WithBackground } from './stories/cards.stories'
function App() {
  // const [count, setCount] = useState(0)
  return (
    <>
      <Header />
      <Banner buttonProps={{ ...Primary.args }} />
      <About  />
      
    </>
  )
}

export default App

import './App.css'

import Starter from './components/starter/Starter';
import Title from './components/title/Title';
import Reaction from './components/conteiners/Reaction';
import Memory from './components/conteiners/Memory';
import Verbal from './components/conteiners/Verbal';
import Visual from './components/conteiners/Visual';
import Button from './components/button/Button';

function App() {
  return (
    <>
    <div className='main'>

    <Starter />

    <div className='forSummery'>

    <Title />

    <Reaction />

    <Memory />

    <Verbal />

    <Visual />

    <Button />

    </div>

    </div>
    </>
  )
}

export default App

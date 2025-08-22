import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button } from './stories/Button'
import Cards from './stories/cards'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className='bg-[#0f0233] h-15' >
        <nav className='flex  h-15 justify-between place-items-center text-white align-middle p-2  '>
          <h1>Logo</h1>
          <ul className='space-x-4 '>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Contact</a>
          </ul>
        </nav>
      </div>

      <div className='h-svh bg-[linear-gradient(to_bottom,rgba(15,2,51,0.1),rgba(15,2,51,1)),url("/images/istockphoto-1325466022-612x612.jpg")] bg-center bg-cover bg-no-repeat flex items-end justify-center'>
        <div className='flex flex-col text-center items-center m-20' >
        <p className='text-white text-center font-bold text-xl mb-10'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Error, quae.</p>
          <Button
            label="Contact"
            size="large"
            primary={true}

            
          />


          </div>
</div>


      <div className='flex justify-place-items-center flex-col p-10'>

          <div className='text-center mb-10  '>
              <h1 className='text-[#0f0233] font-bold text-2xl'>About Us</h1>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
          </div>
        
          <div className='flex gap-10 justify-between text-center flex-col md:flex-row'>
            <Cards
              title='Frontend'
              content={
                <>
                  <p className='p-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero magni deleniti aperiam pariatur mollitia, reiciendis sequi. A quo architecto cum?</p>
                  <Button className='bg-[#0f0233] rounded px-2 text-white' label='readmore' size='small' />
                </>
              }
              backgroundColor='#d6d6d6'
              size='medium'
            />
            <Cards
              title='Backend'
              content={
                <>
                  <p className='p-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero magni deleniti aperiam pariatur mollitia, reiciendis sequi. A quo architecto cum?</p>
                  <Button className='bg-[#0f0233] rounded px-2 text-white' label='readmore' size='small' />
                </>
              }
              backgroundColor='#d6d6d6'
              size='medium'
            />
            <Cards
              title='Fullstack'
              content={
                <>
                  <p className='p-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero magni deleniti aperiam pariatur mollitia, reiciendis sequi. A quo architecto cum?</p>
                  <Button className='bg-[#0f0233] rounded px-2 text-white' label='readmore' size='small' />
                </>
              }
              backgroundColor='#d6d6d6'
              size='medium'
            />
          </div>
      </div>
      
    </>
  )
}

export default App

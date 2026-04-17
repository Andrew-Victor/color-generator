import { useState } from 'react'
import './app.css'
import Color from './Components/Color'
import refresh from './assets/refresh.png'
function randomHex() {
  return (
    '#' +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, '0')
  )
}

function App() {
  let [color, setColor] = useState([
    { color: '#5bb32a', flag: false },
    { color: '#260e9d', flag: false },
    { color: '#bf91ee', flag: false },
    { color: '#f0b44f', flag: false },
  ])
  function handleRestart() {
    console.log('clicked')
    setColor((prevState) => {
      return prevState.map((colors) => {
        if (colors.flag) {
          return colors
        } else {
          return {
            color: randomHex(),
            flag: colors.flag,
          }
        }
      })
    })
  }
  return (
    <>
      <button
        onClick={handleRestart}
        className='fixed top-4 right-4 bg-white p-3 rounded-full shadow-lg cursor-pointer w-20 h-20'
      >
        <img src={refresh} alt='' srcset='' />{' '}
      </button>
      <div className='flex flex-row h-screen w-screen'>
        {color.map((c, index) => {
          return <Color colorObject={c} setColor={setColor} index={index}></Color>
        })}
      </div>
    </>
  )
}

export default App

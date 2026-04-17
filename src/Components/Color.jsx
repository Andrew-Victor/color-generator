import { useState } from 'react'
import ToolTip from './ToolTip'
import unlockedImg from '../assets/unlocked.png'
const LockIcon = ({ size = '24px', color = 'currentColor', strokeWidth = 1.5 }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    strokeWidth={strokeWidth}
    stroke={color}
    style={{ width: size, height: size }}
  >
    <path
      strokeL
      inecap='round'
      strokeLinejoin='round'
      d='M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z'
    />
  </svg>
)
const UnlockIcon = ({ color = 'currentColor', size = '24px' }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    strokeWidth={1.5}
    stroke={color}
    style={{ width: size, height: size }}
  >
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M13.5 10.5V6.75a4.5 4.5 0 1 1 9 0v3.75M3.75 21.75h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H3.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z'
    />
  </svg>
)

const getTextColor = (hex) => {
  const cleanHex = hex.replace('#', '')

  const r = parseInt(cleanHex.substring(0, 2), 16)
  const g = parseInt(cleanHex.substring(2, 4), 16)
  const b = parseInt(cleanHex.substring(4, 6), 16)

  const brightness = (r * 299 + g * 587 + b * 114) / 1000

  return brightness > 128 ? '#000000' : '#ffffff'
}
export default function Color({ colorObject, setColor, index }) {
  const [isCopied, setIsCopied] = useState(false)
  const [cor, setCor] = useState([])
  let locked = colorObject.flag
  let color = colorObject.color
  let textColor = getTextColor(color)

  const handleLockBtn = () => {
    setColor((prevState) => {
      return prevState.map((colors, i) => {
        if (i === index) {
          return {
            ...colors,
            flag: !colors.flag,
          }
        } else {
          return colors
        }
      })
    })
  }
  const handleCopy = async (e) => {
    e.stopPropagation()

    try {
      await navigator.clipboard.writeText(color)
      setIsCopied(true)
      const x = e.clientX
      const y = e.clientY

      setCor([x, y])
      setTimeout(() => setIsCopied(false), 1000)
    } catch (err) {
      console.error('Failed to copy!', err)
    }
  }
  return (
    <>
      <div
        style={{ backgroundColor: color }}
        className='flex h-full w-full place-items-end p-30 static gap-8'
        onClick={(e) => handleCopy(e)}
      >
        <p style={{ color: textColor }}> {color}</p>
        <button onClick={handleLockBtn}>
          {locked ? (
            <LockIcon color={textColor} size='42px' />
          ) : (
            <UnlockIcon color={textColor} size='42px' />
          )}
        </button>
      </div>

      {isCopied && <ToolTip copied={isCopied} x={cor[0]} y={cor[1]} textColor={textColor} />}
    </>
  )
}

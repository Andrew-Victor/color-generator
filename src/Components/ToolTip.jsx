export default function ToolTip({ copied, x, y, textColor }) {
  return (
    <div
      className='absolute mb-12 border-green-400'
      style={{
        top: `${y}px`,
        left: `${x}px`,
        transform: 'translate(-50%, -50%)',
        color: textColor,
      }}
    >
      {copied ? 'copied to clipboard' : 'falid to copy'}
    </div>
  )
}

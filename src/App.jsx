import { useState } from 'react'
import './App.css'

function App() {
  const [pin, setPin] = useState('1234567890')
  const [input, setInput] = useState('')
  const [mode, setMode] = useState('normal') // normal | change-verify | change-new
  const [message, setMessage] = useState('INPUT CODE')

  const handleDigit = (digit) => {
    setInput((prev) => prev + digit)
  }

  const handleReset = () => {
    setInput('')
    setMode('normal')
    setMessage('INPUT CODE')
  }

  const handleName = () => {
    setMessage('MICOLE JUSTINE DAVID')
  }

  const handleSubj = () => {
    setMessage('CPEITEL3')
  }

  const handlePin = () => {
    setMode('change-verify')
    setInput('')
    setMessage('ENTER CURRENT CODE')
  }

  const handleEnter = () => {
    if (mode === 'normal') {
      if (input === pin) {
        setMessage('OPEN')
      } else {
        setMessage('LOCKED')
      }
      setInput('')
    } else if (mode === 'change-verify') {
      if (input === pin) {
        setMode('change-new')
        setMessage('ENTER NEW CODE')
        setInput('')
      } else {
        setMessage('INVALID CODE')
        setInput('')
      }
    } else if (mode === 'change-new') {
      if (input.length >= 8) {
        setPin(input)
        setMessage('CHANGE CODE SUCCESSFUL')
        setInput('')
        setMode('normal')
      } else {
        setMessage('CODE SHOULD BE 8 DIGITS')
        setInput('')
      }
    }
  }

  const digitButtons = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

  return (
    <div className="app">
      <h1 className="title">Security Locker</h1>

      <div className="display">
        <div className="display-message">{message}</div>
        <div className="display-input">{input}</div>
      </div>

      <div className="keypad">
        {digitButtons.map((d) => (
          <button
            key={d}
            className="key key-digit"
            onClick={() => handleDigit(d)}
          >
            {d}
          </button>
        ))}

        <button className="key key-control" onClick={handleReset}>
          RESET
        </button>
        <button className="key key-digit" onClick={() => handleDigit('0')}>
          0
        </button>
        <button className="key key-control" onClick={handleEnter}>
          ENTER
        </button>

        <button className="key key-control" onClick={handlePin}>
          PIN
        </button>
        <button className="key key-control" onClick={handleName}>
          NAME
        </button>
        <button className="key key-control" onClick={handleSubj}>
          SUBJ
        </button>
      </div>
    </div>
  )
}

export default App

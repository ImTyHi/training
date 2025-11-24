import { useState } from 'react'
import './App.css'

function App() {
  const [inputText, setInputText] = useState('HELLO')
 
  // Simple ASCII art generator function
  const generateAsciiArt = (text) => {
    const asciiMap = {
      'A': [
        ' █████ ',
        '██   ██',
        '███████',
        '██   ██',
        '██   ██'
      ],
      'B': [
        '██████ ',
        '██   ██',
        '██████ ',
        '██   ██',
        '██████ '
      ],
      'C': [
        ' ██████',
        '██     ',
        '██     ',
        '██     ',
        ' ██████'
      ],
      'D': [
        '██████ ',
        '██   ██',
        '██   ██',
        '██   ██',
        '██████ '
      ],
      'E': [
        '███████',
        '██     ',
        '█████  ',
        '██     ',
        '███████'
      ],
      'F': [
        '███████',
        '██     ',
        '█████  ',
        '██     ',
        '██     '
      ],
      'G': [
        ' ██████',
        '██     ',
        '██  ███',
        '██   ██',
        ' ██████'
      ],
      'H': [
        '██   ██',
        '██   ██',
        '███████',
        '██   ██',
        '██   ██'
      ],
      'I': [
        '███████',
        '   ██  ',
        '   ██  ',
        '   ██  ',
        '███████'
      ],
      'J': [
        '     ██',
        '     ██',
        '     ██',
        '██   ██',
        ' ██████'
      ],
      'K': [
        '██   ██',
        '██  ██ ',
        '█████  ',
        '██  ██ ',
        '██   ██'
      ],
      'L': [
        '██     ',
        '██     ',
        '██     ',
        '██     ',
        '███████'
      ],
      'M': [
        '███████',
        '██ █ ██',
        '██ █ ██',
        '██   ██',
        '██   ██'
      ],
      'N': [
        '██   ██',
        '███  ██',
        '██ █ ██',
        '██  ███',
        '██   ██'
      ],
      'O': [
        ' ██████',
        '██    ██',
        '██    ██',
        '██    ██',
        ' ██████'
      ],
      'P': [
        '██████ ',
        '██   ██',
        '██████ ',
        '██     ',
        '██     '
      ],
      'Q': [
        ' ██████',
        '██    ██',
        '██ ██ ██',
        '██  ████',
        ' ███████'
      ],
      'R': [
        '██████ ',
        '██   ██',
        '██████ ',
        '██  ██ ',
        '██   ██'
      ],
      'S': [
        ' ██████',
        '██     ',
        ' █████ ',
        '     ██',
        '██████ '
      ],
      'T': [
        '███████',
        '   ██  ',
        '   ██  ',
        '   ██  ',
        '   ██  '
      ],
      'U': [
        '██   ██',
        '██   ██',
        '██   ██',
        '██   ██',
        ' ██████'
      ],
      'V': [
        '██   ██',
        '██   ██',
        '██   ██',
        ' ██ ██ ',
        '  ███  '
      ],
      'W': [
        '██   ██',
        '██   ██',
        '██ █ ██',
        '██ █ ██',
        '███████'
      ],
      'X': [
        '██   ██',
        ' ██ ██ ',
        '  ███  ',
        ' ██ ██ ',
        '██   ██'
      ],
      'Y': [
        '██   ██',
        ' ██ ██ ',
        '  ███  ',
        '   ██  ',
        '   ██  '
      ],
      'Z': [
        '███████',
        '    ██ ',
        '   ██  ',
        '  ██   ',
        '███████'
      ],
      '0': [
        ' ██████',
        '██   ██',
        '██   ██',
        '██   ██',
        ' ██████'
      ],
      '1': [
        '   ██  ',
        '  ███  ',
        '   ██  ',
        '   ██  ',
        '███████'
      ],
      '2': [
        ' ██████',
        '     ██',
        ' ██████',
        '██     ',
        '███████'
      ],
      '3': [
        '███████',
        '     ██',
        '███████',
        '     ██',
        '███████'
      ],
      '4': [
        '██   ██',
        '██   ██',
        '███████',
        '     ██',
        '     ██'
      ],
      '5': [
        '███████',
        '██     ',
        '███████',
        '     ██',
        '███████'
      ],
      '6': [
        ' ██████',
        '██     ',
        '███████',
        '██   ██',
        ' ██████'
      ],
      '7': [
        '███████',
        '     ██',
        '    ██ ',
        '   ██  ',
        '  ██   '
      ],
      '8': [
        ' ██████',
        '██   ██',
        ' ██████',
        '██   ██',
        ' ██████'
      ],
      '9': [
        ' ██████',
        '██   ██',
        ' ██████',
        '     ██',
        ' ██████'
      ],
      ' ': [
        '       ',
        '       ',
        '       ',
        '       ',
        '       '
      ],
      '!': [
        '   ██  ',
        '   ██  ',
        '   ██  ',
        '       ',
        '   ██  '
      ]
    }

    const lines = ['', '', '', '', '']
    const cleanText = text.toUpperCase().slice(0, 10) // Limit to 10 characters

    for (let char of cleanText) {
      const charPattern = asciiMap[char] || asciiMap[' ']
      for (let i = 0; i < 5; i++) {
        lines[i] += charPattern[i] + '  '
      }
    }

    return lines.join('\n')
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">ASCII Text Generator</h1>
        <div className="input-section">
          <label htmlFor="textInput" className="label">
            Enter text (max 10 characters):
          </label>
          <input
            id="textInput"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value.slice(0, 10))}
            className="text-input"
            placeholder="Type something..."
            maxLength={10}
          />
        </div>
        <div className="ascii-output">
          <pre className="ascii-art">{generateAsciiArt(inputText)}</pre>
        </div>
        <div className="info">
          <p>Supports letters, numbers, and spaces</p>
        </div>
      </div>
    </div>
  )
}

export default App

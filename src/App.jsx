import { useState } from 'react'
import './App.css'

function App() {
  const [sub, setSub] = useState({})
  const [name, setName] = useState('')
  const [marks, setMarks] = useState('')
  const [max, setMax] = useState('')
  const [min, setMin] = useState('')

  const Subject = () => {
    if (!name || marks === '') return

    setSub({
      ...sub,
      [name]: Number(marks)
    })

    setName('')
    setMarks('')
  }

  const MaxSub = () => {
    const keys = Object.keys(sub)

    let maxMarks = -1
    let maxSub = ''

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i]

      if (sub[key] > maxMarks) {
        maxMarks = sub[key]
        maxSub = key
      }
    }

    setMax(maxSub)
  }

  const MinSub = () => {
    const keys = Object.keys(sub)

    let minMarks = Infinity
    let minSub = ''

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i]

      if (sub[key] < minMarks) {
        minMarks = sub[key]
        minSub = key
      }
    }

    setMin(minSub)
  }

  return (
    <div className='App'>
      <h1>Student Result</h1>

      <div className='input'>
        <input
          type='text'
          placeholder='Enter Subject'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type='number'
          placeholder='Enter Marks'
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />

        <button onClick={Subject}>Add Subject</button>
      </div>

      <br />

      <button onClick={MaxSub}>Find Max</button>
      <button onClick={MinSub}>Find Min</button>

      <h2>Highest Marks: {max}</h2>
      <h2>Lowest Marks: {min}</h2>

      <div>
        <h3>All Subjects:</h3>
        {Object.keys(sub).map((key) => (
          <p key={key}>
            {key} : {sub[key]}
          </p>
        ))}
      </div>
    </div>
  )
}

export default App

import './App.css'
import { useState } from 'react'

function App() {
  const [otp, setOtp] = useState('');

  const generateOtp = () => {
    const otp = Math.floor(Math.random() * 9000 + 1000)
    alert(`Your OTP is ${otp}`)
    setOtp(`Your OTP is ${otp}`)

  }

  return (
    <>
      <div>
        <div className='flex flex-col items-center justify-center gap-10'>
          <h1 className="text-2xl font-bold">OTP Generator</h1>
          <button onClick={generateOtp}>Get OTP</button>
          <p>{otp}</p>
        </div>
      </div>
    </>
  )
}

export default App

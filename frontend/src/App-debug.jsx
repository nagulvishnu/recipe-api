import { useState, useEffect } from 'react'

function App() {
  const [message, setMessage] = useState('Loading...')
  const [data, setData] = useState(null)

  useEffect(() => {
    console.log('App component mounted')
    
    // Test basic fetch
    fetch('http://localhost:9097/api/recipes?page=1&limit=2')
      .then(response => {
        console.log('Response received:', response.status)
        return response.json()
      })
      .then(result => {
        console.log('Data received:', result)
        setMessage('API connected successfully!')
        setData(result)
      })
      .catch(error => {
        console.error('Error:', error)
        setMessage('Error connecting to API: ' + error.message)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Recipe API Debug</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-lg mb-4">{message}</p>
        {data && (
          <div>
            <h2 className="text-xl font-semibold mb-2">API Response:</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default App

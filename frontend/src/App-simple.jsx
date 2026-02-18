import { useState, useEffect } from 'react'

function App() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    console.log('Starting API call...')
    fetch('http://localhost:9090/api/recipes?page=1&limit=12')
      .then(response => {
        console.log('Response status:', response.status)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        return response.json()
      })
      .then(data => {
        console.log('Full API response:', data)
        console.log('Content length:', data?.length || 0)
        setRecipes(data || [])
        setLoading(false)
      })
      .catch(error => {
        console.error('API Error:', error)
        setError(error.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-600">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Recipe API</h1>
      
      <div className="mb-4 p-4 bg-blue-100 rounded">
        <p>Debug Info: Found {recipes.length} recipes</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">{recipe.title}</h3>
            <p className="text-gray-600 text-sm mb-2">{recipe.cuisine}</p>
            {recipe.rating && (
              <p className="text-sm">Rating: {recipe.rating} ⭐</p>
            )}
            <p className="text-sm text-gray-500 mt-2">
              Prep: {recipe.prepTime || 'N/A'}m | Cook: {recipe.cookTime || 'N/A'}m
            </p>
          </div>
        ))}
      </div>
      
      {recipes.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500">No recipes found</p>
          <p className="text-gray-400 text-sm mt-2">Check browser console (F12) for debug information</p>
        </div>
      )}
    </div>
  )
}

export default App

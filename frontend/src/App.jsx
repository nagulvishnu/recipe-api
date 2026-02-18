import { useState, useEffect } from 'react'
import RecipeCard from './components/RecipeCard'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'
import './App.css'

function App() {
  const [recipes, setRecipes] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalElements, setTotalElements] = useState(0)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [limit, setLimit] = useState(12)

  const fetchRecipes = async (page, search = '', limit = 12) => {
    setLoading(true)
    try {
      const response = await fetch(
        `http://localhost:9090/api/recipes?page=${page}&limit=${limit}`
      )
      const data = await response.json()
      
      let filteredContent = data.filter(recipe => recipe && recipe.title) // Filter out null recipes
      if (search) {
        filteredContent = filteredContent.filter(recipe =>
          recipe.title?.toLowerCase().includes(search.toLowerCase()) ||
          recipe.cuisine?.toLowerCase().includes(search.toLowerCase())
        )
      }
      
      setRecipes(filteredContent)
      // For simple array response, we'll calculate pagination manually
      setTotalPages(Math.ceil(8451 / limit)) // Total recipes known from backend
      setTotalElements(8451)
    } catch (error) {
      console.error('Error fetching recipes:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecipes(currentPage, searchTerm, limit)
  }, [currentPage, limit])

  const handleSearch = (term) => {
    setSearchTerm(term)
    setCurrentPage(1)
    fetchRecipes(1, term, limit)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Recipe API</h1>
              <p className="mt-2 text-gray-600">Discover delicious recipes from around the world</p>
            </div>
            <div className="text-sm text-gray-500">
              {totalElements} recipes found
            </div>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <SearchBar onSearch={handleSearch} />
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Show:</label>
            <select 
              value={limit} 
              onChange={(e) => {
                setLimit(Number(e.target.value))
                setCurrentPage(1)
              }}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={6}>6</option>
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={48}>48</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : recipes.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-500 text-lg">No recipes found</div>
            <p className="text-gray-400 mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            {/* Recipe Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App

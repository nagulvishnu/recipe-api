import { useState } from 'react'

const RecipeCard = ({ recipe }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const formatTime = (minutes) => {
    if (!minutes) return 'N/A'
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  const truncateText = (text, maxLength) => {
    if (!text) return 'No description available'
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  const getRatingStars = (rating) => {
    if (!rating) return 'No rating'
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>)
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>)
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>)
    }
    
    return stars
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Recipe Header */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 leading-tight flex-1">
            {recipe.title || 'Untitled Recipe'}
          </h3>
          {recipe.rating && (
            <div className="ml-2 flex items-center">
              <span className="text-sm font-medium text-gray-600 mr-1">
                {recipe.rating.toFixed(1)}
              </span>
              <div className="flex">
                {getRatingStars(recipe.rating)}
              </div>
            </div>
          )}
        </div>

        {/* Cuisine Badge */}
        {recipe.cuisine && (
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
              {recipe.cuisine}
            </span>
          </div>
        )}

        {/* Description */}
        <div className="mb-4">
          <p className="text-gray-600 text-sm leading-relaxed">
            {isExpanded 
              ? (recipe.description || 'No description available')
              : truncateText(recipe.description, 100)
            }
          </p>
          {recipe.description && recipe.description.length > 100 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-1"
            >
              {isExpanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {/* Time Information */}
        <div className="grid grid-cols-3 gap-2 text-center border-t pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Prep</span>
            <span className="text-sm font-medium text-gray-900">
              {formatTime(recipe.prepTime)}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Cook</span>
            <span className="text-sm font-medium text-gray-900">
              {formatTime(recipe.cookTime)}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Total</span>
            <span className="text-sm font-medium text-gray-900">
              {formatTime(recipe.totalTime)}
            </span>
          </div>
        </div>

        {/* Servings */}
        {recipe.serves && (
          <div className="mt-3 pt-3 border-t">
            <span className="text-xs text-gray-500">Servings: </span>
            <span className="text-sm font-medium text-gray-900">{recipe.serves}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default RecipeCard

import React, { useState } from 'react';
import { X, ChevronRight, ChevronDown, Clock, Users } from 'lucide-react';
import StarRating from './StarRating';

const RecipeDrawer = ({ recipe, isOpen, onClose }) => {
  const [showTimeDetails, setShowTimeDetails] = useState(false);

  if (!isOpen || !recipe) return null;

  const nutritionFields = [
    { key: 'calories', label: 'Calories' },
    { key: 'carbohydrateContent', label: 'Carbs' },
    { key: 'proteinContent', label: 'Protein' },
    { key: 'fatContent', label: 'Fat' },
    { key: 'fiberContent', label: 'Fiber' },
    { key: 'sodiumContent', label: 'Sodium' },
    { key: 'sugarContent', label: 'Sugar' },
    { key: 'cholesterolContent', label: 'Cholesterol' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-1">{recipe.title}</h2>
              <div className="flex items-center gap-4 text-lg text-gray-600">
                <span className="font-medium">{recipe.cuisine}</span>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>{recipe.serves}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-white hover:bg-opacity-50 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 space-y-8">
              {/* Rating */}
              <div className="flex items-center justify-center">
                <StarRating rating={recipe.rating} />
              </div>

              {/* Description */}
              {recipe.description && (
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">Description</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 leading-relaxed">{recipe.description}</p>
                  </div>
                </div>
              )}

              {/* Time Information */}
              <div>
                <div 
                  className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
                  onClick={() => setShowTimeDetails(!showTimeDetails)}
                >
                  <Clock className="h-5 w-5 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-800">
                    Total Time: {recipe.totalTime || 'N/A'} minutes
                  </h3>
                  {showTimeDetails ? 
                    <ChevronDown className="h-5 w-5 text-gray-500" /> : 
                    <ChevronRight className="h-5 w-5 text-gray-500" />
                  }
                </div>
                {showTimeDetails && (
                  <div className="mt-2 ml-8 space-y-2">
                    <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                      <span className="text-gray-700">Prep Time:</span>
                      <span className="font-medium">{recipe.prepTime || 'N/A'} minutes</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                      <span className="text-gray-700">Cook Time:</span>
                      <span className="font-medium">{recipe.cookTime || 'N/A'} minutes</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Nutrition */}
              {recipe.nutrients && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">Nutrition Information</h3>
                  <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6">
                    <div className="grid grid-cols-2 gap-4">
                      {nutritionFields.map(({ key, label }) => {
                        const value = recipe.nutrients[key];
                        if (!value) return null;
                        return (
                          <div key={key} className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                            <span className="text-gray-600 font-medium">{label}:</span>
                            <span className="font-semibold text-gray-800">{value}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Ingredients */}
              {recipe.ingredients && recipe.ingredients.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">Ingredients</h3>
                  <div className="bg-amber-50 rounded-lg p-4">
                    <ul className="space-y-3">
                      {recipe.ingredients.map((ingredient, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                          <span className="text-gray-700 leading-relaxed">{ingredient}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Instructions */}
              {recipe.instructions && recipe.instructions.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">Instructions</h3>
                  <div className="space-y-4">
                    {recipe.instructions.map((instruction, index) => (
                      <div key={index} className="flex items-start bg-blue-50 rounded-lg p-4">
                        <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white text-sm font-bold rounded-full flex items-center justify-center mr-4 mt-1">
                          {index + 1}
                        </span>
                        <span className="text-gray-700 leading-relaxed">{instruction}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDrawer;
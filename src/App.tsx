import React, { useState, useEffect } from 'react';
import { Filter, Clock, Users, AlertCircle, Database, Loader2 } from 'lucide-react';
import StarRating from './components/StarRating';
import RecipeDrawer from './components/RecipeDrawer';
import FilterPanel from './components/FilterPanel';
import Pagination from './components/Pagination';

const API_BASE_URL = 'http://localhost:8080/api';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  const [filters, setFilters] = useState({
    title: '',
    cuisine: '',
    rating: '',
    totalTime: '',
    calories: ''
  });

  const fetchRecipes = async (page = 1, pageLimit = 15, searchFilters = null) => {
    setLoading(true);
    setError(null);
    
    try {
      let url;
      const params = new URLSearchParams();

      const hasActiveFilters = searchFilters && Object.values(searchFilters).some(v => v !== '');

      if (hasActiveFilters) {
        url = `${API_BASE_URL}/recipes/search`;
        Object.entries(searchFilters).forEach(([key, value]) => {
          if (value) {
            if (key === 'totalTime') {
              params.append('total_time', value);
            } else {
              params.append(key, value);
            }
          }
        });
      } else {
        url = `${API_BASE_URL}/recipes`;
        params.append('page', page.toString());
        params.append('limit', pageLimit.toString());
      }

      const response = await fetch(`${url}?${params}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch recipes: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (data.page !== undefined) {
        // Paginated response
        setRecipes(data.data || []);
        setTotal(data.total || 0);
        setCurrentPage(data.page || 1);
      } else {
        // Search response
        setRecipes(data.data || []);
        setTotal(data.data?.length || 0);
        setCurrentPage(1);
      }
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError(err.message);
      setRecipes([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const loadSampleData = async () => {
    setLoadingData(true);
    try {
      const response = await fetch(`${API_BASE_URL}/recipes/load`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const message = await response.text();
        alert('✅ ' + message);
        // Reload recipes after successful data loading
        await fetchRecipes(1, limit);
      } else {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to load sample data');
      }
    } catch (err) {
      console.error('Error loading sample data:', err);
      alert('❌ Error loading sample data: ' + err.message);
    } finally {
      setLoadingData(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchRecipes(1, limit, filters);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      title: '',
      cuisine: '',
      rating: '',
      totalTime: '',
      calories: ''
    };
    setFilters(clearedFilters);
    setCurrentPage(1);
    fetchRecipes(1, limit);
  };

  const handleRowClick = (recipe) => {
    setSelectedRecipe(recipe);
    setIsDrawerOpen(true);
  };

  const handlePageChange = (newPage) => {
    const hasActiveFilters = Object.values(filters).some(v => v !== '');
    setCurrentPage(newPage);
    if (!hasActiveFilters) {
      fetchRecipes(newPage, limit);
    }
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1);
    const hasActiveFilters = Object.values(filters).some(v => v !== '');
    fetchRecipes(1, newLimit, hasActiveFilters ? filters : null);
  };

  const truncateText = (text, maxLength) => {
    if (!text || text.length <= maxLength) return text || '';
    return text.substring(0, maxLength) + '...';
  };

  useEffect(() => {
    fetchRecipes(1, limit);
  }, []);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Recipe Management System
          </h1>
          <p className="text-xl text-gray-600">Discover and explore delicious recipes from around the world</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-100">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  showFilters 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                <Filter className="h-4 w-4" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>

            <button
              onClick={loadSampleData}
              disabled={loadingData}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
            >
              {loadingData ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Database className="h-4 w-4" />
              )}
              {loadingData ? 'Loading Data...' : 'Load Sample Data'}
            </button>
          </div>

          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearch={handleSearch}
            onClear={handleClearFilters}
            isVisible={showFilters}
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-16">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
              <p className="text-lg text-gray-600">Loading delicious recipes...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-6 w-6 text-red-600" />
              <div>
                <h3 className="text-red-800 font-semibold mb-1">Error Loading Recipes</h3>
                <p className="text-red-700">{error}</p>
                <button 
                  onClick={() => fetchRecipes(currentPage, limit)}
                  className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* No Data State */}
        {!loading && !error && recipes.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-6">
              <Database className="h-20 w-20 mx-auto mb-4" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-3">No recipes found</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              {Object.values(filters).some(v => v !== '') 
                ? 'Try adjusting your filters to find more recipes'
                : 'Get started by loading some sample recipe data'}
            </p>
            <button
              onClick={loadSampleData}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Load Sample Data
            </button>
          </div>
        )}

        {/* Recipes Table */}
        {!loading && !error && recipes.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-800 text-sm uppercase tracking-wide">Title</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-800 text-sm uppercase tracking-wide">Cuisine</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-800 text-sm uppercase tracking-wide">Rating</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-800 text-sm uppercase tracking-wide">Total Time</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-800 text-sm uppercase tracking-wide">Serves</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recipes.map((recipe, index) => (
                    <tr
                      key={recipe.id || index}
                      onClick={() => handleRowClick(recipe)}
                      className="hover:bg-blue-50 cursor-pointer transition-all duration-200 group"
                    >
                      <td className="py-4 px-6">
                        <div className="font-medium text-gray-900 group-hover:text-blue-700 transition-colors">
                          {truncateText(recipe.title, 50)}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {recipe.cuisine || 'Unknown'}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <StarRating rating={recipe.rating} />
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1 text-gray-700">
                          <Clock className="h-4 w-4" />
                          <span>{recipe.totalTime || 'N/A'} min</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1 text-gray-700">
                          <Users className="h-4 w-4" />
                          <span>{recipe.serves || 'N/A'}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              total={total}
              limit={limit}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
            />
          </div>
        )}

        {/* Recipe Drawer */}
        <RecipeDrawer
          recipe={selectedRecipe}
          isOpen={isDrawerOpen}
          onClose={() => {
            setIsDrawerOpen(false);
            setSelectedRecipe(null);
          }}
        />
      </div>
    </div>
  );
}

export default App;
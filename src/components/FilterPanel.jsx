// import React from 'react';
// import { Search, X } from 'lucide-react';

// const FilterPanel = ({ filters, onFilterChange, onSearch, onClear, isVisible }) => {
//   if (!isVisible) return null;

//   return (
//     <div className="border-t pt-6 mt-6 bg-gray-50 rounded-lg p-4">
//       <h3 className="text-lg font-semibold mb-4 text-gray-800">Filter Recipes</h3>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
//           <input
//             type="text"
//             placeholder="Search by title..."
//             value={filters.title}
//             onChange={(e) => onFilterChange('title', e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Cuisine</label>
//           <input
//             type="text"
//             placeholder="e.g., Italian, Chinese"
//             value={filters.cuisine}
//             onChange={(e) => onFilterChange('cuisine', e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
//           <input
//             type="text"
//             placeholder=">=4.5, <=3.0, =4.0"
//             value={filters.rating}
//             onChange={(e) => onFilterChange('rating', e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Total Time</label>
//           <input
//             type="text"
//             placeholder="<=120, >=30"
//             value={filters.totalTime}
//             onChange={(e) => onFilterChange('totalTime', e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Calories</label>
//           <input
//             type="text"
//             placeholder="<=400, >=200"
//             value={filters.calories}
//             onChange={(e) => onFilterChange('calories', e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
//       </div>
      
//       <div className="flex gap-3">
//         <button
//           onClick={onSearch}
//           className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
//         >
//           <Search className="h-4 w-4" />
//           Search Recipes
//         </button>
        
//         <button
//           onClick={onClear}
//           className="flex items-center gap-2 px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
//         >
//           <X className="h-4 w-4" />
//           Clear All
//         </button>
//       </div>
      
//       <div className="mt-4 text-sm text-gray-600">
//         <p className="mb-1"><strong>Filter Tips:</strong></p>
//         <ul className="list-disc list-inside space-y-1">
//           <li>Use <code className="bg-gray-200 px-1 rounded">>=4.5</code> for rating greater than or equal to 4.5</li>
//           <li>Use <code className="bg-gray-200 px-1 rounded"><=120</code> for time less than or equal to 120 minutes</li>
//           <li>Use <code className="bg-gray-200 px-1 rounded">=300</code> for exact calorie match</li>
//         </ul>
//       </div>
//     </div>
//   )
//   );
// };

// export default FilterPanel;




import React from 'react';
import { Search, X } from 'lucide-react';

const FilterPanel = ({ filters, onFilterChange, onSearch, onClear, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="border-t pt-6 mt-6 bg-gray-50 rounded-lg p-4">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Filter Recipes</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            placeholder="Search by title..."
            value={filters.title}
            onChange={(e) => onFilterChange('title', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cuisine</label>
          <input
            type="text"
            placeholder="e.g., Italian, Chinese"
            value={filters.cuisine}
            onChange={(e) => onFilterChange('cuisine', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
          <input
            type="text"
            placeholder=">=4.5, <=3.0, =4.0"
            value={filters.rating}
            onChange={(e) => onFilterChange('rating', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Time</label>
          <input
            type="text"
            placeholder="<=120, >=30"
            value={filters.totalTime}
            onChange={(e) => onFilterChange('totalTime', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Calories</label>
          <input
            type="text"
            placeholder="<=400, >=200"
            value={filters.calories}
            onChange={(e) => onFilterChange('calories', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      
      <div className="flex gap-3">
        <button
          onClick={onSearch}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Search className="h-4 w-4" />
          Search Recipes
        </button>
        
        <button
          onClick={onClear}
          className="flex items-center gap-2 px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
        >
          <X className="h-4 w-4" />
          Clear All
        </button>
      </div>
      
      <div className="mt-4 text-sm text-gray-600">
        <p className="mb-1"><strong>Filter Tips:</strong></p>
        <ul className="list-disc list-inside space-y-1">
          <li>Use <code className="bg-gray-200 px-1 rounded">&gt;=4.5</code> for rating greater than or equal to 4.5</li>
          <li>Use <code className="bg-gray-200 px-1 rounded">&lt;=120</code> for time less than or equal to 120 minutes</li>
          <li>Use <code className="bg-gray-200 px-1 rounded">=300</code> for exact calorie match</li>
        </ul>
      </div>
    </div>
  );
};

export default FilterPanel;

import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating }) => {
  const stars = [];
  const fullStars = Math.floor(rating || 0);
  const hasHalfStar = (rating || 0) % 1 >= 0.5;
  
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(
        <Star 
          key={i} 
          className="w-4 h-4 fill-yellow-400 text-yellow-400" 
        />
      );
    } else if (i === fullStars && hasHalfStar) {
      stars.push(
        <div key={i} className="relative">
          <Star className="w-4 h-4 text-gray-300" />
          <Star 
            className="w-4 h-4 fill-yellow-400 text-yellow-400 absolute top-0 left-0" 
            style={{ clipPath: 'inset(0 50% 0 0)' }} 
          />
        </div>
      );
    } else {
      stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
    }
  }
  
  return (
    <div className="flex items-center gap-1">
      {stars}
      <span className="ml-1 text-sm text-gray-600">
        ({(rating || 0).toFixed(1)})
      </span>
    </div>
  );
};

export default StarRating;
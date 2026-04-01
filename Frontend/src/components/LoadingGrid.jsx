import React from 'react';

function LoadingGrid() {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6'>
      {[...Array(12)].map((_, i) => (
        <div key={i} className='rounded-xl overflow-hidden bg-dark-800 border border-dark-700'>
          {/* Image Skeleton */}
          <div className='aspect-square shimmer'></div>

          {/* Footer Skeleton */}
          <div className='p-4 space-y-3'>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-full shimmer'></div>
              <div className='flex-1'>
                <div className='h-3 bg-dark-700 rounded shimmer mb-2'></div>
                <div className='h-2 bg-dark-700 rounded shimmer w-2/3'></div>
              </div>
            </div>

            <div className='flex justify-between'>
              <div className='h-2 bg-dark-700 rounded shimmer w-1/3'></div>
              <div className='h-2 bg-dark-700 rounded shimmer w-1/3'></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingGrid;

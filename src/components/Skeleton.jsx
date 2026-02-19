import React from 'react';

const SkeletonCard = () => {
    return (
        <div className="flex-none w-[160px] md:w-[200px] h-[240px] md:h-[300px] bg-netflix-gray/50 rounded-md animate-pulse"></div>
    );
};

const SkeletonRow = () => {
    return (
        <div className="ml-4 md:ml-8 my-4 md:my-8">
            <div className="h-6 w-48 bg-netflix-gray/50 rounded mb-4 animate-pulse"></div>
            <div className="flex gap-2 md:gap-4 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        </div>
    );
};

export default SkeletonRow;

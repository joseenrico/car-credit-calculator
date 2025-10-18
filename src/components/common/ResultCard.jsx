import React from 'react';

const ResultCard = ({ 
  title, 
  value, 
  subtitle,
  gradientFrom = 'from-indigo-50', 
  gradientTo = 'to-blue-50',
  borderColor = 'border-indigo-600'
}) => {
  return (
    <div className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} p-4 rounded-lg border-l-4 ${borderColor}`}>
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      {subtitle && (
        <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
      )}
    </div>
  );
};

export default ResultCard;
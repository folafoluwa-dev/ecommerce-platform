// src/components/common/LoadingStates.jsx
import React from 'react';

export const FullPageLoading = ({ message = "Loading..." }) => (
  <div className="min-h-screen bg-stone-50 flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-700 mx-auto mb-4"></div>
      <p className="text-gray-600">{message}</p>
    </div>
  </div>
);

export const CardLoading = () => (
  <div className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
    <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
  </div>
);

export const ProductCardLoading = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
    <div className="h-48 bg-gray-200"></div>
    <div className="p-4">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2 mb-3"></div>
      <div className="h-6 bg-gray-200 rounded w-1/3"></div>
    </div>
  </div>
);

export const TableLoading = ({ rows = 5 }) => (
  <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
    <div className="animate-pulse">
      <div className="h-12 bg-gray-100 border-b border-gray-200"></div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-16 border-b border-gray-100 flex items-center px-6">
          <div className="h-4 bg-gray-200 rounded w-1/4 mr-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
        </div>
      ))}
    </div>
  </div>
);

export const ButtonLoading = ({ children, loading, ...props }) => (
  <button
    {...props}
    disabled={loading || props.disabled}
    className={`${props.className || ''} disabled:opacity-50 disabled:cursor-not-allowed`}
  >
    {loading ? (
      <span className="flex items-center justify-center">
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Loading...
      </span>
    ) : (
      children
    )}
  </button>
);

export const InlineLoading = ({ size = "md" }) => {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-8 w-8 border-3"
  };

  return (
    <div className={`animate-spin rounded-full ${sizeClasses[size]} border-green-700 border-t-transparent`}></div>
  );
};

export const Skeleton = ({ className, count = 1 }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
    ))}
  </>
);

export const LoadingOverlay = ({ message = "Processing..." }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-8 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto mb-4"></div>
      <p className="text-gray-900 font-medium">{message}</p>
    </div>
  </div>
);

export default {
  FullPageLoading,
  CardLoading,
  ProductCardLoading,
  TableLoading,
  ButtonLoading,
  InlineLoading,
  Skeleton,
  LoadingOverlay
};
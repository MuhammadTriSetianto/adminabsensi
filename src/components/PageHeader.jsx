import React from "react";
const PageHeader = ({ title, subtitle }) => {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600 bg-clip-text text-transparent mb-2">
        {title}
      </h1>
      <p className="text-gray-500 text-lg">{subtitle}</p>
    </div>
  );
};
export default PageHeader;
import React from 'react';

function TechnicalPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Technical Details</h1>
      <div className="space-y-4">
        <p className="text-lg">
          This application is built using modern web technologies:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>React for the user interface</li>
          <li>Tailwind CSS for styling</li>
          <li>JavaScript ES6+ features</li>
          <li>React Hooks for state management</li>
        </ul>
      </div>
    </div>
  );
}

export default TechnicalPage;

import React, { Suspense } from 'react';
const Puzzle = React.lazy(()=> import('./components/Puzzle/Puzzle'));

function App() {
  return (
    <div>
      <Suspense fallback="Loading...">
      <Puzzle puzzleId="1" />
      </Suspense>
    </div>
  );
}

export default App;

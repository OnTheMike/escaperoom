import React, { Suspense } from 'react';
import { ThemeProvider } from 'react-jss';
import {Header} from './components/Header/Header';
const Puzzle = React.lazy(() => import('./components/Puzzle/Puzzle'));


const theme = {
  colorPrimary: 'black'
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Header />
      <Suspense fallback="Loading escaperoom">
        <Puzzle />
      </Suspense>
    </ThemeProvider>
  );
}

export default App;

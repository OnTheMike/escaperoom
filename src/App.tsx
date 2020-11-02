import React, { Suspense } from 'react';
import { ThemeProvider } from 'react-jss';
import { Header } from './components/Header';
import { GameContextProvider, useGameContext } from './GameContext';
const Puzzle = React.lazy(() => import('./components/Puzzle'));

const theme = {
  colorPrimary: 'black'
}


function App() {
  // if(localStorage.getItem())
  //get state from localStorage
  // let playerId=localStorage.getItem('playerId')||getUUID();
  // localStorage.setItem('playerId',playerId);

  return (
    <ThemeProvider theme={theme}>
        <Header />
        <Suspense fallback="Loading escaperoom">
          <GameContextProvider>
            <Puzzle />
          </GameContextProvider>
        </Suspense>
    </ThemeProvider>
  );
}

export default App;

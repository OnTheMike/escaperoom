import React, { Suspense } from 'react';
import { ThemeProvider } from 'react-jss';
import { Header } from './components/Header';
import { GameContextProvider } from './GameContext';
const Puzzle = React.lazy(() => import('./components/Puzzle'));

const theme = {
  colorPrimary: 'black'
}

const getUUID=() => {
  let dt = new Date().getTime();
  const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    var r = (dt + Math.random() * 16) % 16 | 0;
    dt = Math.floor(dt / 16);
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });

  return uuid;
}

function App() {
  // if(localStorage.getItem())
  //get state from localStorage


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

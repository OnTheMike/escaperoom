import React, { Suspense } from 'react';
import injectSheet, { ThemeProvider, useTheme } from 'react-jss';
import { Header } from './components/Header';
import { GameContextProvider, useGameContext } from './GameContext';

const Puzzle = React.lazy(() => import('./components/Puzzle'));

const theme = {
  buttonColor: '#8F4848',
  fontFamily: 'Praetorium',
  paddingLeft: 20
}

const styles = {
  '@font-face': [
    {
      fontFamily: 'Praetorium',
      fontStyle: 'normal',
      fontWeight: 'normal',
      src: [
        'url("/fonts/PRAEBRG_.woff") format("woff")'
      ]
    }]
}

function App() {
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

//@ts-ignore
export default injectSheet(styles)(App);

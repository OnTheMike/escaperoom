import React, { Suspense } from 'react';
import injectSheet, { ThemeProvider, useTheme } from 'react-jss';
import { Header } from './components/Header';
import Timer from './components/Timer';
import TitleBar from './components/TitleBar';
import { GameContextProvider, useGameContext } from './GameContext';

const Puzzle = React.lazy(() => import('./components/Puzzle'));

const theme = {
  buttonColor: '#8F4848',
  fontFamily: 'Praetorium',
  marginLeft: 20,
  marginTop: 30,
  letterSpacing: `0.10em !important`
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
    }],
  '@global': {
    html: {
      overflowY: 'scroll',
      margin: 0,
      padding: 0,
      border: 0,
      outline: 0,
      verticalAlign: 'baseline',
      background: 'transparent'
    },
    body: {
      margin: 0,
      padding: 0,
      position: 'static',
      overflowY: 'auto',
    },
    'h1, h2, h3, h4, h5, h6, p, span, ul, li': {
      margin: 0,
      padding: 0
    },
    svg: {
      display: 'block'
    },
    'p, h1, h2, h3, h4, h5, h6': {
      padding: 0,
      margin: 0
    },
    a: {
      textDecoration: 'none',
      '&:focus': {
        outline: 0
      }
    },

    button: {
      '&:focus': {
        outline: 0
      }
    },
    input: {
      '&:focus': {
        outline: 0
      }
    },

    iframe: {
      border: 0,
      padding: 0,
      margin: 0
    },
  }
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Header />
      <Suspense fallback="Loading escaperoom">
        <GameContextProvider>
          <React.Fragment>
           <TitleBar><Timer/></TitleBar>
            <Puzzle />
          </React.Fragment>
        </GameContextProvider>
      </Suspense>
    </ThemeProvider>
  );
}

//@ts-ignore
export default injectSheet(styles)(App);

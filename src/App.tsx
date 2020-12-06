import React, { Suspense } from 'react';
import injectSheet, { createUseStyles, ThemeProvider } from 'react-jss';
import { Header } from './components/Header';
import Timer from './components/Timer';
import { GameContextProvider } from './GameContext';

const Puzzle = React.lazy(() => import('./components/Puzzle'));

const theme = {
  primaryColor: '#8F4848',
  fontFamily: 'Praetorium',
  fontSize: 20,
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
      background: 'transparent',
      height: '100%'
    },
    body: {
      margin: 0,
      padding: 0,
      position: 'static',
      overflowY: 'auto',
      height: '100%',
      backgroundColor: '#efefef',
      fontFamiliy: 'Verdana'
    },
    // 'h1, h2, h3, h4, h5, h6, p, span, ul, li': {
    //   margin: 0,
    //   padding: 0
    // },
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

const useStyles = createUseStyles(() => ({
  // title:{
  //     marginLeft: theme.marginLeft,
  //     marginTop: theme.marginTop
  // },
  siteContainer:
  {
    borderLeftWidth: 2,
    borderLeftStyle: 'solid',
    borderLeftColor: 'lightgrey',
    borderRightWidth: 1,
    borderRightStyle: 'solid',
    borderRightColor: 'lightgrey',
    width: 1024,
    marginLeft: 'auto',
    marginRight: 'auto',
    minHeight: '100%',
    backgroundImage: `url('/images/rome_bg.jpg')`,
    //backgroundAttachment: 'fixed',
    paddingTop: 15,
    paddingBottom: 15
  }
}))

function App() {
  const classes = useStyles();

  return (
    <ThemeProvider theme={theme}>
      <div className={classes.siteContainer}>
        <Header />
        <Suspense fallback="Loading escaperoom">
          <GameContextProvider>
            <React.Fragment>
              <Timer />
              <Puzzle />
            </React.Fragment>
          </GameContextProvider>
        </Suspense>
      </div>
    </ThemeProvider>
  );
}

//@ts-ignore
export default injectSheet(styles)(App);

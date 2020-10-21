import React from 'react';
import { createUseStyles } from 'react-jss';

const useStyles = createUseStyles({
    // '@font-face': [
    //     {
    //       fontFamily: 'MontserratRegular',
    //       src: [
    //         'url("https://static.talparadio.nl/fonts/montserrat/Montserrat-Regular.ttf")'
    //       ]
    //     }],
    header: {
      "background-image":"url(/images/header_bg.jpg)",
        padding: {top: 10, left: 16, bottom: 10},
        color: 'white',
        position: 'fixed',
        width: '100%'
      }
      
    //   /* Page content */
    //   .content {
    //     padding: 16px;
    //   }
      
    //   /* The sticky class is added to the header with JS when it reaches its scroll position */
    //   .sticky {
    //     position: fixed;
    //     top: 0;
    //     width: 100%
    //   }
      
    //   /* Add some top padding to the page content to prevent sudden quick movement (as the header gets a new position at the top of the page (position:fixed and top:0) */
    //   .sticky + .content {
    //     padding-top: 102px;
    //   }
  })

export const Header = () => {
    const classes = useStyles();
    return (
        <div className={classes.header} id="myHeader">
            <h2>De weg naar Rome</h2>
        </div>
    )
}
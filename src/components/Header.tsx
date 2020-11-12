import React from 'react';
import { createUseStyles, useTheme } from 'react-jss';

const useStyles = createUseStyles((theme:any) => ({
    // '@font-face': [
    //     {
    //       fontFamily: 'MontserratRegular',
    //       src: [
    //         'url("https://static.talparadio.nl/fonts/montserrat/Montserrat-Regular.ttf")'
    //       ]
    //     }],
    header: {
 
        //position: 'fixed',
        zIndex:1000,
        fontFamily: theme.fontFamily,
        letterSpacing: `0.10em !important`,
        fontSize: 30,
        backgroundColor: theme.buttonColor,
        width: 600,
        borderTopRightRadius: 40,
        borderBottomRightRadius: 40
      },
    time: {
      float:"right",
      "padding-right":10
    },
    headerTitle: {
      color: 'white',
      paddingLeft:theme.paddingLeft,
      paddingTop:10,
      paddingBottom:10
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
  }))

export const Header = () => {
    const classes = useStyles(useTheme());
    return (
        <div className={classes.header} id="myHeader">
            <h2 className={classes.headerTitle}>De weg naar Rome</h2>
        </div>
    )
}

export default Header;
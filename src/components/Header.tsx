import React from 'react';
import { createUseStyles, useTheme } from 'react-jss';

const useStyles = createUseStyles((theme: any) => ({
  header: {
    marginTop: 30,
    marginBottom: 30,
    zIndex: 1000,
    fontFamily: theme.fontFamily,
    letterSpacing: theme.letterSpacing,
    fontSize: 30,
    backgroundColor: theme.buttonColor,
    width: 600,
    borderTopRightRadius: 40,
    borderBottomRightRadius: 40
  },
  time: {
    float: "right",
    paddingRight: 10
  },
  headerTitle: {
    color: 'white',
    marginLeft: theme.marginLeft,
    paddingTop: 10,
    paddingBottom: 10
  }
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
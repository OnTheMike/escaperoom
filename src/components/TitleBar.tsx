import React, { useEffect } from 'react';
import { createUseStyles, useTheme } from 'react-jss';

const useStyles = createUseStyles((theme: any) => ({
    titleBar: {
        color: 'white',
        fontFamily: theme.fontFamily,
        backgroundColor: theme.primaryColor,
        paddingLeft: theme.marginLeft,
        letterSpacing: theme.letterSpacing,
        marginTop: theme.marginTop + 20,
        fontSize: 20,
        paddingTop: 7,
        paddingBottom: 7,
        width: 150,
        borderTopRightRadius: 15,
        borderBottomRightRadius: 15
    }
}))

const TitleBar = ({ children }: { children: React.ReactNode }) => {
    const classes = useStyles(useTheme());

    return <div className={classes.titleBar}>
        {children}
    </div>
}

export default TitleBar;
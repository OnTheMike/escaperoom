import React from 'react';
import { createUseStyles, useTheme } from 'react-jss';

const useStyles = createUseStyles((theme:any) => ({
    button: {
        background: theme.buttonColor,
        borderRadius: 40,
        paddingLeft: 20,
        paddingRight: 20,
        height: 40,
        color: 'white',
        border: 0,
        fontSize:20,
        fontFamily: theme.fontFamily,
        letterSpacing: `0.10em !important`
    }
}))

const Button = ({ children, onClick }: { children: React.ReactNode, onClick?: any }) => {
    const classes = useStyles(useTheme);
    return (
        //@ts-ignore
        <button className={classes.button} onClick={onClick}>{children}</button>
    )
}

export default Button;
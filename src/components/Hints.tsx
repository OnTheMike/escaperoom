import React, { useEffect } from 'react';
import { createUseStyles } from 'react-jss';
import { Text } from './Text'

type HintsProps =
    {
        source: string[];
    }

    const useStyles = createUseStyles({
        collapsed: {
            display:'none'
        },
        hint: {
            color:"lightgrey"
        }

        
    })

export const Hints = ({ source }: HintsProps) => {
    const [openHintCounter,setOpenHintCounter]=React.useState(0);
    const classes=useStyles();

    return (
        <React.Fragment>
            {source.map((value, index) => {
                return <div key={index}>
                    <h2 className={classes.hint}>hint {index+1}</h2>
                    <div className={classes.collapsed}>
                    <Text source={[value]} />
                    </div>
                </div>
            })}
        </React.Fragment>
    );
}
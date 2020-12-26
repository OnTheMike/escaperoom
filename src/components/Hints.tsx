import React from 'react';
import { createUseStyles } from 'react-jss';
import { useGameContext } from '../GameContext';
import { Text } from './Text';
import * as engine from '../services/engine';
import TitleBar from './TitleBar';

type HintsProps =
    {
        source: string[];
    }

const useStyles = createUseStyles((theme:any) => ({
    hintsContainer:{
        marginLeft: theme.marginLeft,
        marginTop: theme.marginTop
    },
    hint: {
        float:'left'
    },
    hintNumber:
    {
    extend:'hint',
      marginRight:5  
    },
    blurred:
    {
        extend: 'hint',
        filter: `blur(6px)`,
        '-webkit-filter': 'blur(6px)',
        cursor: 'pointer'
    },
    hintContainer: {
        clear:'both'
    }

}))

export const Hints = ({ source }: HintsProps) => {
    const classes = useStyles();
    const {state, dispatch}=useGameContext();

    const openHint = (event: React.MouseEvent<HTMLElement>) => {
        
        //only open the hint if the previous one is already opened
        if (event.currentTarget.dataset.key && (+event.currentTarget.dataset.key) - state.openedHints === 1) {
            //TODO: register opening the hint
            event.preventDefault();
            engine.registerHint(state.playerId, state.openedHints+1);
            dispatch({type:'setOpenedHints',value:state.openedHints+1});
        }
    }

    return (
        <React.Fragment>
            <TitleBar>hints</TitleBar>
            <div className={classes.hintsContainer}>
            {source.map((value, index) => {
                return <div key={index} className={classes.hintContainer}><span className={classes.hintNumber}>{index+1}.</span>
                    <span className={index<state.openedHints?classes.hint:classes.blurred} data-key={index + 1} onClick={openHint}>
                         <Text source={[value]} /></span>
                </div>
            })}
            </div>
        </React.Fragment>
    );
}

export default Hints;
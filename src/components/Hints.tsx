import React, { useEffect } from 'react';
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
        marginLeft: theme.marginLeft
    },
    collapsed: {
        display: 'none'
    },
    open: {
        display: 'block'
    },
    hintButton:{
        color: 'white',
        fontFamily: theme.fontFamily,
        backgroundColor: theme.primaryColor,
        letterSpacing: theme.letterSpacing,
        marginTop: theme.marginTop + 20,
        fontSize: 15,
        paddingTop: 4,
        paddingBottom: 4,
        paddingLeft: 10,
        paddingRight: 10,
        borderRadius: 15,
        float: 'left',
        marginRight: 20
    },
    openhint: {
        extend: 'hintButton'
    },
    closedhint:
    {
        extend: 'hintButton',
        opacity: 0.4
    }

}))

export const Hints = ({ source }: HintsProps) => {
    const classes = useStyles();
    const {state, dispatch}=useGameContext();

    const openHint = (event: React.MouseEvent<HTMLElement>) => {
        event.preventDefault();

        //only open the hint if the previous one is already opened
        if (event.currentTarget.dataset.key && (+event.currentTarget.dataset.key) - state.openedHints == 1) {
            //TODO: register opening the hint
            engine.registerHint(state.playerId, state.openedHints+1);
            dispatch({type:'setOpenedHints',value:state.openedHints+1});
            //event.currentTarget.nextElementSibling!.className = classes.open;
            //event.currentTarget.className=classes.openhint;
        }
    }

    return (
        <React.Fragment>
            <TitleBar>hints</TitleBar>
            <div className={classes.hintsContainer}>
            {source.length>0&&<span>Hints kunnen alleen op volgorde geopend worden</span>}
            {source.map((value, index) => {
                return <span>
                    <button className={index<state.openedHints?classes.openhint:classes.closedhint} data-key={index + 1} onClick={openHint}>hint {index + 1}</button>
                    </span>
            })}
            {source.map((value, index) => {
                return <div key={index}>
                    <div className={index<state.openedHints?classes.open:classes.collapsed}>
                        <Text source={[value]} />
                    </div>
                </div>
            })}
            </div>
        </React.Fragment>
    );
}

export default Hints;
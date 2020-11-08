import { ENGINE_METHOD_ALL } from 'constants';
import React, { useEffect } from 'react';
import { createUseStyles } from 'react-jss';
import { useGameContext } from '../GameContext';
import { Text } from './Text';
import * as engine from '../services/engine';

type HintsProps =
    {
        source: string[];
    }

const useStyles = createUseStyles({
    collapsed: {
        display: 'none'
    },
    open: {
        display: 'block'
    },
    openhint: {
        color: "black",
        "font-size": 12
    },
    closedhint:
    {
        color: "lightgrey",
        "font-size": 12
    }

})

export const Hints = ({ source }: HintsProps) => {
    //const [openedHints, setOpenendHints] = React.useState(0);
    const classes = useStyles();
    const {state, dispatch}=useGameContext();

    const openHint = (event: React.MouseEvent<HTMLElement>) => {
        event.preventDefault();

        //only open the hint if the previous one is already opened
        if (event.currentTarget.dataset.key && (+event.currentTarget.dataset.key) - state.openedHints == 1) {
            //TODO: register opening the hint
            engine.registerHint(state.playerId, state.openedHints+1);
            dispatch({type:'setOpenedHints',value:state.openedHints+1});
            event.currentTarget.nextElementSibling!.className = classes.open;
            event.currentTarget.className=classes.openhint;
        }
    }

    return (
        <React.Fragment>
            {source.length>0&&<span>Hints kunnen alleen op volgorde geopend worden</span>}
            {source.map((value, index) => {
                return <div key={index}>
                    <h2 className={index<state.openedHints?classes.openhint:classes.closedhint} data-key={index + 1} onClick={openHint}>hint {index + 1}</h2>
                    <div className={index<state.openedHints?classes.open:classes.collapsed}>
                        <Text source={[value]} />
                    </div>
                </div>
            })}
        </React.Fragment>
    );
}

export default Hints;
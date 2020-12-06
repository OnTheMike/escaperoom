import React, { useEffect } from 'react';
import { createUseStyles, useTheme } from 'react-jss';
import { useGameContext } from '../GameContext';
import * as engine from '../services/engine';
import { GameState } from '../shared/interfaces';
import TextArea from './TextArea';

const useStyles=createUseStyles((theme:any)=> ({
    finishContainer: {
        marginLeft: theme.marginLeft,
        fontSize: 30
    },
    valueSpan: {
        fontFamily: theme.fontFamily
    }
}));

const Finish = () => {
    const { state } = useGameContext();
    const [gameState, setGameState] = React.useState<GameState>({ playerId: "", elapsedTime: 0, puzzleId: "" });
    const [elapsedTime, setElapsedTime] = React.useState("");

    const classes=useStyles(useTheme());

    useEffect(() => {
        (async () => {
            //TODO: fetch score for user
            const gState = await engine.gameState(state.playerId);
            console.log(JSON.stringify(gState));
            setGameState(gState);
            setElapsedTime(new Date(1970, 0, 1, 0, 0, gState.elapsedTime).toLocaleTimeString());
        })()
    }, [state]);


    return <React.Fragment>
    <div className={classes.finishContainer}>
        <div>Gebruikte tijd: <span className={classes.valueSpan}>{elapsedTime}</span></div>
        <div>Gebruikte hints: <span className={classes.valueSpan}>{gameState.hints}</span></div>
        <div>Foutieve antwoorden: <span className={classes.valueSpan}>{gameState.wrongAnswers}</span></div>
    </div>
    <TextArea title="Donatie" puzzleId="donation" />
    </React.Fragment>
}

export default Finish;
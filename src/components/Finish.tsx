import React, { useEffect } from 'react';
import { createUseStyles, useTheme } from 'react-jss';
import { useGameContext } from '../GameContext';
import * as engine from '../services/engine';
import { GameState } from '../shared/interfaces';
import TextArea from './TextArea';
import Share from './Share';

const useStyles = createUseStyles((theme: any) => ({
    finishContainer: {
        marginLeft: theme.marginLeft,
        marginBottom: 20
    },
    certificate: {
        fontFamily: theme.fontFamily,
        fontSize: 30,
        paddingTop: 15,
        paddingLeft: 15,
        paddingRight: 15,
        paddingBottom: 5,
        marginTop: 30,
        marginBottom: 30,
        width: 560,
        height: 380,
        textAlign: 'center',
        display: 'table-cell',
        verticalAlign: 'middle',
        backgroundImage: `url('/images/rome/perkament.jpg')`
    },
    valueSpan: {
        fontFamily: theme.fontFamily
    },
    playerName:
    {
        fontSize: 45,
        marginBottom: 30
    }
}));

const Finish = () => {
    const { state } = useGameContext();
    const [gameState, setGameState] = React.useState<GameState>({ playerId: "", elapsedTime: 0, puzzleId: "" });
    const [elapsedTime, setElapsedTime] = React.useState("");

    const classes = useStyles(useTheme());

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
            <div className={classes.certificate}>
                <div className={classes.playerName} >{gameState.name}</div>
            <div>Gebruikte tijd: <span className={classes.valueSpan}>{elapsedTime}</span></div>
            <div>Gebruikte hints: <span className={classes.valueSpan}>{gameState.hints}</span></div>
            <div>Foute antwoorden: <span className={classes.valueSpan}>{gameState.wrongAnswers}</span></div>
            </div>
        </div>
        <Share title={`Ik heb "De Romeinse koerier" uitgespeeld in ${elapsedTime}!`}/>
        <TextArea title="Donatie" puzzleId="donation" />
    </React.Fragment>
}

export default Finish;
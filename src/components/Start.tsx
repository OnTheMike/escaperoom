import React, { useEffect } from 'react';
import * as engine from '../services/engine';
import { createUseStyles, useTheme } from 'react-jss';
import { AnswerType } from '../shared/interfaces';
import { useGameContext } from '../GameContext';
import Button from './Button';

const useStyles = createUseStyles((theme:any) => ({
    answer: {
        marginLeft: theme.marginLeft,
        marginTop: theme.marginTop + 20
    },
    input: {
    borderRadius: 15,
    fontSize: 25,
    marginTop: 10,
    height: 40,
    marginRight: 20
    }
}))

export const Start = () => {
    const [name, setName] = React.useState('');
    const { state, dispatch } = useGameContext();
    const classes = useStyles(useTheme());

    const startGame = async () => {
        //start the game
        console.log("Start the game");
        const result = await engine.startGame(state.playerId, name);

        if (result && result.nextPuzzleId) {
            dispatch({ type: 'setPuzzleId', value: result.nextPuzzleId });
        }
    }

    return (
        <div className={classes.answer}>Kies een naam: <input className={classes.input} onChange={(e: any) => setName(e.target.value)} /><Button onClick={() => startGame()}>Start spel</Button></div>
    )
}

export default Start;
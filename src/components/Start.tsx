import React, { useEffect } from 'react';
import * as engine from '../services/engine';
import { createUseStyles } from 'react-jss';
import { AnswerType } from '../shared/interfaces';
import { useGameContext } from '../GameContext';
import Button from './Button';

const useStyles = createUseStyles({
    answer: {
        "border-style": "line"
    }
})

export const Start = () => {
    const [name, setName] = React.useState('');
    const { state, dispatch } = useGameContext();
    const classes = useStyles();

    const startGame = async () => {
        //start the game
        console.log("Start the game");
        const result = await engine.startGame(state.playerId, name);

        if (result && result.nextPuzzleId) {
            dispatch({ type: 'setActivePuzzleId', value: result.nextPuzzleId });
        }
    }

    return (
        <div className={classes.answer}>Kies een naam: <input onChange={(e: any) => setName(e.target.value)} /><Button onClick={() => startGame()}>Start spel</Button></div>
    )
}

export default Start;
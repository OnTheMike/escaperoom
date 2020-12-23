import React from 'react';
import * as engine from '../services/engine';
import { createUseStyles, useTheme } from 'react-jss';
import { useGameContext } from '../GameContext';
import Button from './Button';
import TextArea from './TextArea';
import TitleBar from './TitleBar';

const useStyles = createUseStyles((theme: any) => ({
    answer: {
        marginLeft: theme.marginLeft,
        marginTop: theme.marginTop + 20,
        fontSize: theme.fontSize
    },
    input: {
        borderRadius: 15,
        fontSize: 25,
        marginTop: 10,
        height: 40,
        marginRight: 20,
        paddingLeft: 10
    }
}))

export const Start = () => {
    const [name, setName] = React.useState('');
    const { state, dispatch } = useGameContext();
    const classes = useStyles(useTheme());

    const onNameInput = (event: any) => {
        setName(event.target.value);
    }

    const onKeyDown = (event: any) => {
        console.log(event.key);
        if (event.key === "Enter")
            startGame();
    }

    const startGame = async () => {
        //start the game
        console.log("Start the game");
        const result = await engine.startGame(state.playerId, name);

        if (result && result.nextPuzzleId) {
            dispatch({ type: 'setElapsedTime', value: 0 });
            dispatch({ type: 'setPuzzleId', value: result.nextPuzzleId });
        }
    }

    return (
        <React.Fragment>
            <TextArea title="Uitleg" puzzleId="uitleg" />
        
            <TitleBar>Start spel</TitleBar>
            <div className={classes.answer}>Kies een naam: <input className={classes.input} onChange={(e: any) => setName(e.target.value)} onKeyDown={onKeyDown} /><Button onClick={() => startGame()}>Start spel</Button></div>
            <TextArea title="Donatie" puzzleId="donation" />
        </React.Fragment>
    )
}

export default Start;
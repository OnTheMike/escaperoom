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

export const Answer = ({answerType}:{answerType:string}) => {
    const [answer, setAnswer] = React.useState('');
    const [answerState, setAnswerState] = React.useState('');
    const { state, dispatch } = useGameContext();
    const classes=useStyles();

    const startGame = async () => {
        //start the game
        console.log("Start the game");
        const result = await engine.startGame(state.playerId, answer);

        if (result && result.nextPuzzleId) {
            dispatch({ type: 'setActivePuzzleId', value: result.nextPuzzleId });
        }
        setAnswer('');

    }

    const checkAnswer = async () => {
        console.log(`answer: ${answer}`);
        if ((answer === '') && (answerType !== AnswerType.NEXT)) {
            setAnswerState("NONE");
            return;
        }

        const result = await engine.validatePuzzle(state.activePuzzleId, answer, state.playerId);

        console.log(JSON.stringify(result));
        if (result && result.elapsedTime)
            dispatch({ type: 'setElapsedTime', value: result.elapsedTime });

        if (result && result.correct) {
            //reset fields
            setAnswerState('');
            setAnswer('');
            dispatch({ type: 'setActivePuzzleId', value: result.nextPuzzleId });
        }
        else
            setAnswerState("INCORRECT");
    }

    const next = () => {
        checkAnswer();
    }

    const reset = () => {
        //localStorage.removeItem('gameContext');
        dispatch({type:'reset',value:''});
    }

    let answerInput;
    switch (answerType) {
        case AnswerType.DEADEND:
            answerInput=<div className={classes.answer}><Button onClick={reset}>Reset</Button></div>
            break;
        case AnswerType.NEXT:
            answerInput=<div className={classes.answer}><Button onClick={next}>Verder</Button></div>
            break;
        default:
            answerInput=<div className={classes.answer}><input onChange={(e: any) => setAnswer(e.target.value)} /><Button onClick={checkAnswer}>Check</Button></div>;
            break;
    }

    let answerResponse;

    switch (answerState) {
        case "NONE":
            answerResponse = <h2>Vul een antwoord in</h2>;
            break;
        case "CORRECT":
            answerResponse = <h2>Ja, je antwoord is goed!</h2>;
            break;
        case "INCORRECT":
            answerResponse = <h2>Je antwoord is fout!</h2>;
            break;
    }

    return (
        <React.Fragment>
        {answerInput}
        {answerResponse}
        </React.Fragment>
    );

}

export default Answer;
import React from 'react';
import * as engine from '../services/engine';
import { createUseStyles, useTheme } from 'react-jss';
import { AnswerType } from '../shared/interfaces';
import { useGameContext } from '../GameContext';
import Button from './Button';
import TitleBar from './TitleBar';

const useStyles = createUseStyles((theme: any) => ({
    answerBox: {
        marginTop: theme.marginTop,
        marginLeft: theme.marginLeft,
        '& h2':{
            fontSize: 15
        },
        fontSize: theme.fontSize
    },
    answer: {
        borderStyle: "line",
        verticalAlign: 'middle'
    },
    input: {
        borderRadius: 15,
        fontSize: 25,
        marginTop: 10,
        height: 40,
        marginRight: 20,
        paddingLeft: 10
    },
    inputWrong: {
        extend: 'input',
        //borderColor: 'red',
        borderColor: theme.primaryColor,
        borderWidth:6,
        //color:'white'
    }
}))

export const Answer = ({ answerType, question }: { answerType: string, question?: string }) => {
    const [answer, setAnswer] = React.useState('');
    const [answerState, setAnswerState] = React.useState('');
    const { state, dispatch } = useGameContext();
    const classes = useStyles(useTheme());

    // const startGame = async () => {
    //     //start the game
    //     console.log("Start the game");
    //     const result = await engine.startGame(state.playerId, answer);

    //     if (result && result.nextPuzzleId) {
    //         dispatch({ type: 'setPuzzleId', value: result.nextPuzzleId });
    //     }
    //     setAnswer('');

    // }

    const onAnswerInput = (event:any) => {
        setAnswer(event.target.value);
        setAnswerState('');
    }

    const onKeyDown = (event:any) => {
        console.log(event.key);
        if(event.key==="Enter")
            checkAnswer();
    }

    const checkAnswer = async () => {
        console.log(`answer: ${answer}`);
        if ((answer === '') && (answerType !== AnswerType.NEXT)) {
            setAnswerState("NONE");
            return;
        }

        const result = await engine.validatePuzzle(state.puzzleId, answer, state.playerId);

        console.log(JSON.stringify(result));
        if (result && result.elapsedTime)
            dispatch({ type: 'setElapsedTime', value: result.elapsedTime });

        if (result && result.correct) {
            //reset fields
            setAnswerState('');
            setAnswer('');
            dispatch({ type: 'setPuzzleId', value: result.nextPuzzleId });
        }
        else
            setAnswerState("INCORRECT");
    }

    const next = () => {
        checkAnswer();
    }

    const reset = () => {
        dispatch({ type: 'reset', value: '' });
    }

    let answerInput;
    switch (answerType) {
        case AnswerType.DEADEND:
            answerInput = <div className={classes.answer}><Button onClick={reset}>Reset</Button></div>
            break;
        case AnswerType.NEXT:
            answerInput = <div className={classes.answer}><Button onClick={next}>Verder</Button></div>
            break;
        default:
            //answerInput = <div className={classes.answer}><input className={classes.input} onChange={(e: any) => setAnswer(e.target.value)} /><Button onClick={checkAnswer}>Check</Button></div>;
            answerInput = <div className={classes.answer}><input className={answerState==="INCORRECT"?classes.inputWrong:classes.input} onKeyDown={onKeyDown} onChange={onAnswerInput} value={answer} /><Button onClick={checkAnswer}>Check</Button></div>;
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
            answerResponse = <h2>Dit is niet het goede antwoord!</h2>;
            break;
    }

    return (
        <React.Fragment>
            {answerType !== AnswerType.NEXT && answerType !== AnswerType.DEADEND && <TitleBar>Opdracht</TitleBar>}

            <div className={classes.answerBox}>
                {question !== null && <h2>{question}</h2>}
                {answerInput}
                {answerResponse}
            </div>
        </React.Fragment>
    );

}

export default Answer;
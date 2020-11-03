import React, { useContext, useEffect } from 'react';
import * as engine from '../services/engine';
import { createUseStyles } from 'react-jss';
import { Text } from './Text';
import { Hints } from './Hints';
import { PuzzleProps, AnswerType } from '../shared/interfaces';
import { useGameContext } from '../GameContext';

const Timer = React.lazy(() => import('./Timer'));

const useStyles = createUseStyles({
    content: {
        padding: { top: 80, left: 16 }
    },
    answer: {
        "border-style": "line"
    }
})

const Puzzle = () => {
    const defaultState: PuzzleProps = { puzzleId: "", title: "", body: [""], answerType: "", hints: [""] };
    const [puzzleLoading, setLoading] = React.useState(true);
    const [puzzleData, setData] = React.useState(defaultState);
    const [answer, setAnswer] = React.useState('');
    const [answerState, setAnswerState] = React.useState('');
    const [activePuzzleId, setActivePuzzleId] = React.useState(localStorage.getItem('activePuzzleId') || defaultState.puzzleId);
    //const [playerId, setplayerId] = React.useState(localStorage.getItem('playerId') || "");
    const [startSeconds, setStartSeconds] = React.useState(0);
    const classes = useStyles();
    const { state, dispatch } = useGameContext();
    const playerId = state.playerId;

    useEffect(() => {
        (async () => {
            console.log(`${state.activePuzzleId}!=${puzzleData.puzzleId}`);
            if (state.activePuzzleId != puzzleData.puzzleId) {
                setLoading(true);
                setData(await engine.useFetchPuzzle(state.activePuzzleId));
                setLoading(false);
                console.log("called when data changes");
            }
        })()
    }, [state]);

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
        if ((answer === '') && (puzzleData.answerType !== AnswerType.NEXT)) {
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
        localStorage.removeItem('gameContext');
    }

    if (puzzleLoading) {
        return <span>puzzle wordt geladen</span>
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

    let answerField;
    switch (puzzleData.answerType) {
        case AnswerType.INTRO:
            //calculate unique gameid
            answerField = <div className={classes.answer}>Kies een naam: <input value={answer} onChange={(e: any) => setAnswer(e.target.value)} /><button onClick={() => startGame()}>Start spel</button></div>
            break;
        case AnswerType.DEADEND:
            answerField = <div className={classes.answer}><button onClick={reset}>Reset</button></div>
            break;
        case AnswerType.NEXT:
            answerField = <div className={classes.answer}><button onClick={next}>Verder</button></div>
            break;
        default:
            answerField = <div className={classes.answer}><input value={answer} onChange={(e: any) => setAnswer(e.target.value)} /><button onClick={() => checkAnswer()}>Check</button></div>;
            break;
    }

    //console.log(JSON.stringify(puzzleData.body));

    return (
        <div className={classes.content}>
            {puzzleData.answerType != AnswerType.INTRO && <Timer startSeconds={state.elapsedTime} />}
            <h1>{puzzleData.title}</h1>
            <div><Text source={puzzleData.body ?? [""]} /></div>
            {answerField}
            {answerResponse}
            <Hints source={puzzleData.hints ?? [""]} />
        </div>
    )
}

export default Puzzle;
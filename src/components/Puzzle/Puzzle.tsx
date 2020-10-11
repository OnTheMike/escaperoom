import { defaultCipherList } from 'constants';
import React, { useEffect } from 'react';
import { idText, reduceEachTrailingCommentRange } from 'typescript';
import { fetchPuzzle, validatePuzzle } from '../../services/engine';

type PuzzleProps = {
    puzzleId: string;
    title?: string;
    body?: string;
}

const Puzzle = ({ puzzleId }: PuzzleProps) => {
    const defaultState: PuzzleProps = { puzzleId: puzzleId, title: "", body: "" };
    const [puzzleLoading, setLoading] = React.useState(true);
    const [error, setError] = React.useState('');
    const [puzzleData, setData] = React.useState(defaultState);
    const [answer, setAnswer] = React.useState('');
    const [answerState, setAnswerState] = React.useState('');
    useEffect(() => {
        (async () => {
            setLoading(true);
            setData(await fetchPuzzle(puzzleId));
            setLoading(false);
            console.log("called when data changes");
        })()
    }, []);

    const checkAnswer = async () => {
        console.log(answer);
        if (answer == '') {
            setAnswerState("NONE");
            return;
        }
        if (await validatePuzzle(puzzleId, answer))
            setAnswerState("CORRECT");
        else
            setAnswerState("INCORRECT");
    }

    // useEffect(() => {
    //     (async () => {
    //     if (answer == '')
    //         return;

    //     if (validatePuzzle(puzzleId, answer))
    //         setAnswerState("CORRECT");
    //     else
    //         setAnswerState("INCORRECT");
    //     })()
    // }, [answer]);

    if (puzzleLoading) {
        return <span>puzzle wordt geladen</span>
    }

    let answerField;

    switch (answerState) {
        case "NONE":
            answerField = <h2>Vul een antwoord in</h2>;
            break;
        case "CORRECT":
            answerField = <h2>Ja, je antwoord is goed!</h2>;
            break;
        case "INCORRECT":
            answerField = <h2>Je antwoord is fout!</h2>;
    }
    return (
        <React.Fragment>
            <h1>{puzzleData.title}</h1>
            <div>{puzzleData.body}</div>
            <input onInput={(e: any) => setAnswer(e.target.value)} /><button onClick={() => checkAnswer()}>Check</button>
            {answerField}
        </React.Fragment>
    )
}

export default Puzzle;
import React, { useEffect } from 'react';
import * as engine from '../services/engine';
import ReactMarkdown from 'react-markdown';
import { createUseStyles } from 'react-jss';
import { PuzzleProps, AnswerType } from '../shared/interfaces';


// type PuzzleProps = {
//     puzzleId: string;
//     title?: string;
//     body?: string;
//     answerType: AnswerType;
// }

// enum AnswerType {
//     INPUT,
//     NEXT,
//     START,
//     FINISH
// }

const useStyles = createUseStyles({
    content: {
        padding: { top: 80, left: 16 }
    }

    //   /* Page content */
    //   .content {
    //     padding: 16px;
    //   }

    //   /* The sticky class is added to the header with JS when it reaches its scroll position */
    //   .sticky {
    //     position: fixed;
    //     top: 0;
    //     width: 100%
    //   }

    //   /* Add some top padding to the page content to prevent sudden quick movement (as the header gets a new position at the top of the page (position:fixed and top:0) */
    //   .sticky + .content {
    //     padding-top: 102px;
    //   }
})

const Puzzle = () => {
    const defaultState: PuzzleProps = { puzzleId: "start", title: "", body: "", answerType: "" };
    const [puzzleLoading, setLoading] = React.useState(true);
    const [puzzleData, setData] = React.useState(defaultState);
    const [answer, setAnswer] = React.useState('');
    const [answerState, setAnswerState] = React.useState('');
    const [activePuzzleId, setActivePuzzleId] = React.useState(localStorage.getItem('activePuzzleId') || defaultState.puzzleId);
    const [participantId, setParticipantId] = React.useState(localStorage.getItem('participantId') || "");

    const classes = useStyles();

    useEffect(() => {
        (async () => {
            console.log(activePuzzleId);
            localStorage.setItem('activePuzzleId', activePuzzleId);
            setLoading(true);
            setData(await engine.useFetchPuzzle(activePuzzleId));
            setLoading(false);
            console.log("called when data changes");
        })()
    }, [activePuzzleId]);

    const startGame = async () => {
        //start the game
        console.log("Start the game");
        const result=await engine.startGame(participantId,answer);

        if(result&&result.nextPuzzleId)
        {
            setActivePuzzleId(result.nextPuzzleId);
        }
        setAnswer('');

    }

    const checkAnswer = async () => {
        console.log(answer);
        if (answer === '') {
            setAnswerState("NONE");
            return;
        }
        const result = await engine.validatePuzzle(activePuzzleId, answer, participantId);
        if (result&&result.correct) {
            //reset fields
            setAnswerState('');
            setAnswer('');
            setActivePuzzleId(result.nextPuzzleId);
        }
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
        case AnswerType.START:
            //calculate unique gameid
            if (participantId === "") {
                let dt = new Date().getTime();
                const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                    var r = (dt + Math.random() * 16) % 16 | 0;
                    dt = Math.floor(dt / 16);
                    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
                });

                setParticipantId(uuid);
                localStorage.setItem('participantId', uuid);
            }
            answerField = <div>Kies een naam: <input value={answer} onChange={(e: any) => setAnswer(e.target.value)} /><button onClick={() => startGame()}>Start spel</button></div>
            break;
        default:
            answerField = <div><input value={answer} onChange={(e: any) => setAnswer(e.target.value)} /><button onClick={() => checkAnswer()}>Check</button></div>;
            break;
    }

    return (
        <div className={classes.content}>
            <h1>{puzzleData.title}</h1>
            <div><ReactMarkdown source={puzzleData.body} /></div>
            {answerField}
            {answerResponse}
        </div>
    )
}

export default Puzzle;
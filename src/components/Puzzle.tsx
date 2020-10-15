import React, { useEffect } from 'react';
import { fetchPuzzle, startGame, validatePuzzle } from '../services/engine';
import ReactMarkdown from 'react-markdown';
import { createUseStyles } from 'react-jss';
import {PuzzleProps,AnswerType} from '../shared/interfaces';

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
padding: {top: 80, left:16}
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
    const defaultState: PuzzleProps = { puzzleId: "start", title: "", body: "",answerType: "" };
    const [puzzleLoading, setLoading] = React.useState(true);
    const [puzzleData, setData] = React.useState(defaultState);
    const [answer, setAnswer] = React.useState('');
    const [answerState, setAnswerState] = React.useState('');
    const [activePuzzleId, setActivePuzzleId]=React.useState(localStorage.getItem('activePuzzleId')||defaultState.puzzleId);

    const classes=useStyles();

    useEffect(() => {
        (async () => {
            console.log(activePuzzleId);
            localStorage.setItem('activePuzzleId',activePuzzleId);
            setLoading(true);
            setData(await fetchPuzzle(activePuzzleId));
            setLoading(false);
            console.log("called when data changes");
        })()
    }, [activePuzzleId]);

    const checkAnswer = async () => {
        console.log(answer);
        if (answer === '') {
            setAnswerState("NONE");
            return;
        }
        switch (puzzleData.answerType)
        {
            case AnswerType.START:
                //start the game (how to get initial id?)
                //id="start"?
                const startResult=await startGame();
                //store the gameId

                break;
            default:
                const result=await validatePuzzle(activePuzzleId, answer);
                if(result.correct)
                {
                    //reset fields
                    setAnswerState('');
                    setAnswer('');
                    setActivePuzzleId(result.nextId);
                }
                else
                    setAnswerState("INCORRECT");
                break;
        }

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
    switch(puzzleData.answerType)
    {
        case AnswerType.START:
            //calculate unique gameid
            
            answerField=<div><h3>Unieke gamecode</h3><input type=""></input><button>Start spel</button></div>
            break;
        default:
            answerField=<div><input value={answer} onChange={(e: any) => setAnswer(e.target.value)} /><button onClick={() => checkAnswer()}>Check</button></div>;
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
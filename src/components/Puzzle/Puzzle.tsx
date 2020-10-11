import React, { useEffect } from 'react';
import { fetchPuzzle, validatePuzzle } from '../../services/engine';
import ReactMarkdown, * as markdown from 'react-markdown';
import { createUseStyles } from 'react-jss';

type PuzzleProps = {
    puzzleId: string;
    title?: string;
    body?: string;
}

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
    const defaultState: PuzzleProps = { puzzleId: "1", title: "", body: "" };
    const [puzzleLoading, setLoading] = React.useState(true);
    const [error, setError] = React.useState('');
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
        if (answer == '') {
            setAnswerState("NONE");
            return;
        }
        const result=await validatePuzzle(activePuzzleId, answer);
        if(result.correct)
        {
            setAnswerState('');
            setAnswer('');
            setActivePuzzleId(result.nextId);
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
            break;
    }

    return (
        <div className={classes.content}>
            <h1>{puzzleData.title}</h1>
            <div><ReactMarkdown source={puzzleData.body} /></div>
            <input value={answer} onChange={(e: any) => setAnswer(e.target.value)} /><button onClick={() => checkAnswer()}>Check</button>
            {answerField}
        </div>
    )
}

export default Puzzle;
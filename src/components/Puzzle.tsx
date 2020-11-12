import React, { Suspense, useEffect } from 'react';
import * as engine from '../services/engine';
import { createUseStyles, ThemeProvider, useTheme } from 'react-jss';
import Text from './Text';
import Hints from './Hints';

import { PuzzleProps, AnswerType } from '../shared/interfaces';
import { useGameContext } from '../GameContext';
import classes from '*.module.css';
import TitleBar from './TitleBar';

const Answer=React.lazy(() => import('./Answer'));
const Timer = React.lazy(() => import('./Timer'));
const GameStart=React.lazy(() => import('./Start'));
const Finish=React.lazy(() => import('./Finish'));
const Navigation=React.lazy(() => import('./Navigation'));

// const useStyles = createUseStyles((theme:any) => ({
//     content: {
//         paddingLeft: theme.paddingLeft
//     }
// }))

const useStyles=createUseStyles((theme: any)=> ({
    title:{
        marginLeft: theme.marginLeft,
        marginTop: theme.marginTop
    }
}))

const Puzzle = () => {
    const [puzzleLoading, setLoading] = React.useState(true);
    const [puzzleData, setData] = React.useState({} as PuzzleProps);
    //const classes = useStyles(useTheme);
    const { state } = useGameContext();
    const classes=useStyles(useTheme());
    
    useEffect(() => {
        (async () => {
            if (state.activePuzzleId != puzzleData.puzzleId) {
                setLoading(true);
                setData(await engine.useFetchPuzzle(state.activePuzzleId));
                setLoading(false);
                console.log("called when data changes");
            }
        })()
    }, [state]);

    if (puzzleLoading) {
        return <span>puzzle wordt geladen</span>
    }

    //TODO: resolve the reloading of the the time when switching puzzle
    return (
        <React.Fragment>
            {puzzleData.answerType != AnswerType.START && <Suspense fallback=""><TitleBar><Timer startSeconds={state.elapsedTime} /></TitleBar></Suspense>}
            <h1 className={classes.title}>{puzzleData.title}</h1>
            <Text source={puzzleData.body ?? []} />
            {puzzleData.navigation && puzzleData.navigation.length>0 && <Navigation source={puzzleData.navigation} />}
            {puzzleData.answerType == AnswerType.START && <Suspense fallback="Laden..."><GameStart /></Suspense>}
            {(puzzleData.answerType != AnswerType.START && puzzleData.answerType != AnswerType.NONE) && <Suspense fallback="Laden..."><Answer answerType={puzzleData.answerType} /></Suspense>}
            {puzzleData.answerType == AnswerType.FINISH && <Suspense fallback="Laden..."><Finish  /></Suspense>}
            {puzzleData.hints && puzzleData.hints.length>0 && <Hints source={puzzleData.hints} />}
        </React.Fragment>
    )
}

export default Puzzle;
import React, { Suspense, useEffect } from 'react';
import * as engine from '../services/engine';
import { createUseStyles, ThemeProvider, useTheme } from 'react-jss';
import Text from './Text';
import Hints from './Hints';

import { PuzzleProps, AnswerType } from '../shared/interfaces';
import { useGameContext } from '../GameContext';

const Answer=React.lazy(() => import('./Answer'));
const Timer = React.lazy(() => import('./Timer'));
const GameStart=React.lazy(() => import('./Start'));
const Finish=React.lazy(() => import('./Finish'));

const useStyles = createUseStyles((theme:any) => ({
    content: {
        paddingLeft: theme.paddingLeft
    }
}))

const Puzzle = () => {
    const [puzzleLoading, setLoading] = React.useState(true);
    const [puzzleData, setData] = React.useState({} as PuzzleProps);
    const classes = useStyles(useTheme);
    const { state } = useGameContext();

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

    return (
        <div className={classes.content}>
            {puzzleData.answerType != AnswerType.START && <Suspense fallback=""><Timer startSeconds={state.elapsedTime} /></Suspense>}
            <h1>{puzzleData.title}</h1>
            <Text source={puzzleData.body ?? [""]} />
            {puzzleData.answerType == AnswerType.START && <Suspense fallback="Laden..."><GameStart /></Suspense>}
            {(puzzleData.answerType != AnswerType.START && puzzleData.answerType != AnswerType.NONE) && <Suspense fallback="Laden..."><Answer answerType={puzzleData.answerType} /></Suspense>}
            {puzzleData.answerType == AnswerType.FINISH && <Suspense fallback="Laden..."><Finish  /></Suspense>}
            <Hints source={puzzleData.hints ?? [""]} />
        </div>
    )
}

export default Puzzle;
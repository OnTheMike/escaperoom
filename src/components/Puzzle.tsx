import React, { Suspense, useEffect } from 'react';
import * as engine from '../services/engine';
import { createUseStyles, useTheme } from 'react-jss';
import Text from './Text';
import Hints from './Hints';

import { PuzzleProps, AnswerType, Status } from '../shared/interfaces';
import { useGameContext } from '../GameContext';
import Button from './Button';

const TextArea = React.lazy(() => import('./TextArea'));
const Answer = React.lazy(() => import('./Answer'));
const GameStart = React.lazy(() => import('./Start'));
const Finish = React.lazy(() => import('./Finish'));
const Navigation = React.lazy(() => import('./Navigation'));


const useStyles = createUseStyles((theme: any) => ({
    // title:{
    //     marginLeft: theme.marginLeft,
    //     marginTop: theme.marginTop
    // },
    textContainer: {
        marginLeft: theme.marginLeft,
        marginTop: theme.marginTop,
        marginRight: theme.marginLeft
    },
    header: {
        marginBottom: 15
    }
}))

const Puzzle = () => {
    const [puzzleLoading, setLoading] = React.useState(true);
    const [puzzleData, setData] = React.useState({} as PuzzleProps);
    const { state, dispatch } = useGameContext();
    const classes = useStyles(useTheme());

    useEffect(() => {
        (async () => {
            if ((state.puzzleId !== puzzleData.puzzleId) && (puzzleData.puzzleId!=="-1") && (!((state.puzzleId === "start") && (state.existing)))) {
                setLoading(true);
                const newPuzzleData = await engine.useFetchPuzzle(state.puzzleId);
                setData(newPuzzleData);

                console.log('trigger view');
                console.log(JSON.stringify(newPuzzleData));
                //@ts-ignore
                gtag('event', 'page_view', {
                    page_title: newPuzzleData.title
                })

                setLoading(false);
            }
        })()
    }, [state, puzzleData]);

    const continueGame = async () => {
        const gameState = await engine.continueGame(state.playerId);
        dispatch({ type: 'setStatus', value: gameState.status });
    }

    if (state.status === Status.PAUSED) {
        //@ts-ignore
        gtag('event', 'page_view', {
            page_title: "PAUSED"
        })

        return <React.Fragment><div className={classes.textContainer}>
            <h1 className={classes.header}>Je spel is gepauzeerd</h1>
            <Button onClick={continueGame}>Verder spelen</Button>
        </div>
            <Suspense fallback={null}>
                <TextArea title="Donatie" puzzleId="donation" />
            </Suspense>
        </React.Fragment>
    }

    if (puzzleLoading) {
        return <div className={classes.textContainer}><h1 className={classes.header}>Puzzel wordt geladen</h1></div>
    }

    return (
        <React.Fragment>
            <div className={classes.textContainer}>
                <h1 className={classes.header}>{puzzleData.title}</h1>
                <Text source={puzzleData.body ?? []} />
            </div>
            {puzzleData.navigation && puzzleData.navigation.length > 0 && <Navigation source={puzzleData.navigation} />}
            {puzzleData.answerType === AnswerType.START && <Suspense fallback="Laden..."><GameStart /></Suspense>}
            {(puzzleData.answerType !== AnswerType.START && puzzleData.answerType !== AnswerType.NONE && puzzleData.answerType !== AnswerType.FINISH) && <Suspense fallback="Laden..."><Answer answerType={puzzleData.answerType} question={puzzleData.question} /></Suspense>}
            {puzzleData.answerType === AnswerType.FINISH && <Suspense fallback="Laden..."><Finish /></Suspense>}
            {puzzleData.hints && puzzleData.hints.length > 0 && <Hints source={puzzleData.hints} />}
        </React.Fragment>
    )
}

export default Puzzle;
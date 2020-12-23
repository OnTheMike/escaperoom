import React, { useEffect } from 'react';
import * as engine from '../services/engine';
import { createUseStyles, useTheme } from 'react-jss';
import Text from './Text';

import { PuzzleProps } from '../shared/interfaces';
import TitleBar from './TitleBar';

const Answer = React.lazy(() => import('./Answer'));
const GameStart = React.lazy(() => import('./Start'));
const Finish = React.lazy(() => import('./Finish'));
const Navigation = React.lazy(() => import('./Navigation'));

const useStyles = createUseStyles((theme: any) => ({
    textContainer: {
        marginLeft: theme.marginLeft,
        marginTop: theme.marginTop,
        marginRight: theme.marginLeft
    },
    header: {
        marginBottom: 15
    }
}))

const TextArea = ({title,puzzleId}:{title:string,puzzleId:string}) => {
    const [puzzleLoading, setLoading] = React.useState(true);
    const [puzzleData, setData] = React.useState({} as PuzzleProps);
    //const { state, dispatch } = useGameContext();
    const classes = useStyles(useTheme());

    useEffect(() => {
        (async () => {
                setLoading(true);
                setData(await engine.useFetchPuzzle(puzzleId));
                setLoading(false);
        })()
    }, [puzzleData]);

    if (puzzleLoading) {
        return <div className={classes.textContainer}></div>
    }

    //TODO: resolve the reloading of the the time when switching puzzle
    return (
        <React.Fragment>
            <TitleBar>{title}</TitleBar>
            <div className={classes.textContainer}>
                {puzzleData.title!=="" && <h1 className={classes.header}>{puzzleData.title}</h1>}
                <Text source={puzzleData.body ?? []} />
            </div>
        </React.Fragment>
    )
}

export default TextArea;
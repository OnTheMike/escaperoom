import React from 'react';
import Button from './Button';
import { useGameContext } from '../GameContext';
import { NavigationItem } from '../shared/interfaces';
import { createUseStyles, useTheme } from 'react-jss';

const useStyles= createUseStyles((theme:any) => ({
    navigationBox: {
        marginTop: theme.marginTop,
        marginLeft: theme.marginLeft
    }
}))

const Navigation = ({ source }: { source: NavigationItem[] }) => {
    const classes=useStyles(useTheme());
    const { state, dispatch } = useGameContext();

    const loadPuzzle = (nextPuzzleId: string) => {
        dispatch({ type: 'setPuzzleId', value: nextPuzzleId });
    }


    return <div className={classes.navigationBox}>
        {source.map((value, index) => {
            return <Button key={index} onClick={() => loadPuzzle(value.puzzleId)}>{value.text}</Button>
        })}
    </div>
}

export default Navigation;

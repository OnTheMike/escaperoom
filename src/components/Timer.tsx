import React, { useEffect } from 'react';
import { createUseStyles } from 'react-jss';
import { useGameContext } from '../GameContext';
import { Status } from '../shared/interfaces';
import TitleBar from './TitleBar';

import * as engine from '../services/engine';

enum TimeState {
    ROMAN = "ROMAN",
    LATIN = "LATIN"
}

const useStyles = createUseStyles({
    playpause: {
        float: 'right',
        marginRight: 20,
        fill: 'white',
        cursor: 'pointer'
    }
});

const rome = (num: number) => {
    let n = Math.floor(num);
    let b = 0;
    let s = '';
    let o = n;
    for (let a = 5; n; b++, a ^= 7)
        for (o = n % a, n = n / a ^ 0; o--;)
            s = 'IVXLCDM'[o > 2 ? b + n - (n &= -2) + (o = 1) : b] + s;
    return s;
}

export const Timer = () => {

    const { state, dispatch } = useGameContext();
    const [time, setTime] = React.useState(state.elapsedTime);
    const [previousServerTime, setPreviousServerTime] = React.useState(state.elapsedTime);
    const [serverTime, setServerTime] = React.useState(-1);
    const [displayStyle, setDisplayStyle] = React.useState(TimeState.LATIN);
    const [hover, setHover] = React.useState(false);
    const [active, setActive] = React.useState(false);

    const classes = useStyles();
    const switchDisplay = (e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        if (displayStyle === TimeState.ROMAN)
            setDisplayStyle(TimeState.LATIN);
        else
            setDisplayStyle(TimeState.ROMAN);
    }

    useEffect(() => {
        window.onbeforeunload = () => {
            if (state.status===Status.PLAYING && state.puzzleId !== "start")
            {
                engine.pauseGame(state.playerId).then(() => {
                    //game paused
                });
                return "are you sure?";
            }
        };
    }, [state])

    useEffect(() => {
        //when state is updated reset time
        setServerTime(state.elapsedTime);
        setActive(state.status === Status.PLAYING);
    }, [state]);

    useEffect(() => {
        const timer = setInterval(() => {
            if (!active) {
                if (time === 0)
                    setTime(serverTime);
                return;
            }

            if (serverTime > -1) {
                //console.log(`${time}- ${serverTime} = ${time - serverTime}`);
                // if (time - serverTime < 10) 
                if (serverTime !== previousServerTime || serverTime === 0)
                    setTime(serverTime);
                else
                    setTime(time + 1);

                setPreviousServerTime(serverTime);
                // else
                //     setTime(time + 1);
                setServerTime(-1);
            } else
                setTime(time + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [time, serverTime, active]);

    const formatTime = () => {
        //console.log(time);
        const date = new Date(1970, 0, 1, 0, 0, time);

        if (displayStyle === TimeState.ROMAN) {
            let s = "";
            if (date.getHours() > 0)
                s = `${rome(date.getHours() + 1)}:`;
            if (date.getMinutes() > 0)
                s = `${s}${rome(date.getMinutes() + 1)}:`;
            s = `${s}${rome(date.getSeconds() + 1)}`;
            return s;
        }
        else
            return date.toLocaleTimeString();
    }

    const pauseGame = async () => {
        const gameState = await engine.pauseGame(state.playerId);
        dispatch({ type: 'setStatus', value: gameState.status });
    }

    if ((state.puzzleId === "start") || (state.puzzleId === "finish"))
        return <React.Fragment />

    return (
        <TitleBar><div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}><span onClick={switchDisplay}>{formatTime()}</span>{hover && state.status === Status.PLAYING && <span onClick={pauseGame} className={classes.playpause}>
            II
</span>}</div></TitleBar>
    )

}

export default Timer;
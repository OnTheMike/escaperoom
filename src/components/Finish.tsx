import React, { useEffect } from 'react';
import { useGameContext } from '../GameContext';
import * as engine from '../services/engine';
import { GameState } from '../shared/interfaces';

const Finish = () => {
    const { state } = useGameContext();
    const [gameState, setGameState] = React.useState<GameState>({ playerId: "", elapsedTime: 0, puzzleId: "" });
    const [elapsedTime, setElapsedTime] = React.useState("");

    useEffect(() => {
        (async () => {
            //TODO: fetch score for user
            const gState = await engine.gameState(state.playerId);
            console.log(JSON.stringify(gState));
            setGameState(gState);
            setElapsedTime(new Date(1970, 0, 1, 0, 0, gState.elapsedTime).toLocaleTimeString());
        })()
    }, []);


    return <div>
        <div>{elapsedTime}</div>
        <div>Gebruikte hints: {gameState.hints}</div>
        <div>Foutieve antwoorden: {gameState.wrongAnswers}</div>
    </div>
}

export default Finish;
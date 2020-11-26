import React, { useEffect } from 'react';
import { useGameContext } from '../GameContext';
import * as engine from '../services/engine';

const Finish = () =>{
    const { state } = useGameContext();
    const [gameState, updateGameState]=React.useState({elapsedTime:0});

    useEffect(() => {
        (async () => {
            //TODO: fetch score for user
            const gState=await engine.gameState(state.playerId);
            console.log(JSON.stringify(gState));
            updateGameState(gState);
        })()
    }, []);
    

    return <div>
        {gameState.elapsedTime>0 && gameState.elapsedTime}
    </div>
}

export default Finish;
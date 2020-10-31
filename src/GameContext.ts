import { createContext, useContext } from 'react';


export type GameContextType = {
    playerId: string,
    activePuzzleId: string,
    setActivePuzzleId?:() => {}
}

const GameContext = createContext<GameContextType>({playerId:"",activePuzzleId:"intro"});

export default GameContext;
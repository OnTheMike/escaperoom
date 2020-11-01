import React, { createContext, Dispatch } from 'react';

export type GameContextType = {
    playerId: string,
    activePuzzleId: string
}

const initialState: GameContextType = {
    activePuzzleId: "intro",
    playerId: "1234"
}

interface Actions {
    type: string;
    value: any;
}

interface InitContextProps {
    state: GameContextType;
    dispatch: Dispatch<Actions>;
}

export const GameContext = createContext<InitContextProps>({} as InitContextProps);

export const useGameContext = () => React.useContext(GameContext);

export const GameContextProvider = ({ children }: {children:JSX.Element}) => {
    const [state, dispatch] = React.useReducer(reducer, initialState);
    
    return (
     <GameContext.Provider value={{state,dispatch}}> { children }</GameContext.Provider>
    );
};

const reducer = (state:GameContextType, action:Actions) => {
    switch (action.type) {
      case 'setId':
        return {
          ...state,
          playerId:action.value
        };
        
      default:
        return state;
    }
  };
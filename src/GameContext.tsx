import React, { createContext, Dispatch, useEffect } from 'react';

export type GameContextType = {
  playerId: string,
  activePuzzleId: string,
  openedHints: number,
  elapsedTime: number
}

const getUUID = () => {
  let dt = new Date().getTime();
  const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    var r = (dt + Math.random() * 16) % 16 | 0;
    dt = Math.floor(dt / 16);
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });

  return uuid;
}

const initialState: GameContextType = JSON.parse(localStorage.getItem("gameContext") as string) || {
  activePuzzleId: "intro",
  playerId: getUUID(),
  openedHints: 0,
  elapsedTime: 0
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

export const GameContextProvider = ({ children }: { children: JSX.Element }) => {
  const [state, dispatch] = React.useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("gameContext", JSON.stringify(state));

  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}> { children}</GameContext.Provider>
  );
};

const reducer = (state: GameContextType, action: Actions) => {
  switch (action.type) {
    case 'setId':
      return {
        ...state,
        playerId: action.value
      };
    case 'setActivePuzzleId':
      if (action.value != state.activePuzzleId)
        return {
          ...state,
          activePuzzleId: action.value,
          openedHints: 0
        }
      else
        return state;
      break;
    case 'setOpenedHints':
      return {
        ...state,
        openedHints: action.value
      }
      break;
    case 'setElapsedTime':
      return {
        ...state,
        elapsedTime: action.value
      }
      break;
    case 'reset':
      return {
        ...state,
        activePuzzleId: "intro",
        playerId: getUUID(),
        openedHints: 0,
        elapsedTime: 0
      }
      break;
  };
  console.log(JSON.stringify(state));
  return state;
};
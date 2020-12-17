

import React, { createContext, Dispatch, useEffect } from 'react';
import * as engine from './services/engine';
import { Status } from './shared/interfaces';

export type GameContextType = {
  playerId: string,
  puzzleId: string,
  openedHints: number,
  elapsedTime: number,
  existing: boolean,
  status: string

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

const initialState: GameContextType = {
  puzzleId: "start",
  playerId: ("playerId" in localStorage) ? localStorage.getItem("playerId") as string : getUUID(),
  openedHints: 0,
  elapsedTime: 0,
  existing: ("playerId" in localStorage),
  status: Status.PLAYING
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
    (async () => {
      if (state.puzzleId === 'start') {
        if (state.existing) {
          //fetch userData
          const gameState = await engine.gameState(state.playerId);
          dispatch({ type: 'setGameState', value: gameState });
        }
      }
      else
        localStorage.setItem("playerId", state.playerId);

      console.log(JSON.stringify(state));
    })()
  }, [state]);

  //only initialize Google once
  useEffect(() => {
    //initialize Google
    //@ts-ignore
    gtag('js', new Date());
    //@ts-ignore
    gtag('config', 'G-4HK39W01HN', {
      client_storage: 'none',
      client_id: state.playerId,
      send_page_view: false
    });
  }, []);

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
    case 'setPuzzleId':
      if (action.value !== state.puzzleId)
        return {
          ...state,
          puzzleId: action.value,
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
    case 'setStatus':
      return {
        ...state,
        status: action.value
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
        puzzleId: "start",
        playerId: getUUID(),
        openedHints: 0,
        elapsedTime: 0,
        existed: false,
        status: Status.PLAYING
      }
      break;
    case 'setGameState':
      console.log(`setGameState: ${JSON.stringify(action.value)}`);
      return {
        ...action.value
      }
  };
  console.log(JSON.stringify(state));
  return state;
};
import { ApolloClient, createHttpLink, gql, InMemoryCache } from "@apollo/client";

const VALIDATE_ANSWER = gql` mutation ValidateAnswer($gameId: String!,$puzzleId:String!,$playerId:String!,$answer:String!) {
    validateAnswer(gameId: $gameId, playerId: $playerId, puzzleId: $puzzleId, answer: $answer)
        {
            correct
            nextPuzzleId
            elapsedTime
        }
  }
`;

const START_GAME = gql`mutation StartGame($gameId: String!,$playerId:String!,$name:String) {
    startGame(gameId: $gameId, playerId: $playerId, name: $name)
        {
          nextPuzzleId
        }
  }
`;

const FETCH_PUZZLE=gql`query GetPuzzle($gameId: String!, $puzzleId: String!){
    puzzle(gameId: $gameId, puzzleId: $puzzleId) {
        puzzleId
        title
        body
        hints
        answerType
        question
        navigation {
            text
            puzzleId
        }
      }}`;

const REGISTER_HINT=gql`mutation RegisterHint($gameId: String!,$playerId:String!, $openedHints:Int!) {
    registerHint(gameId: $gameId, playerId: $playerId, openedHints: $openedHints){
        playerId
    }
  }
`;

const GAME_STATE=gql`mutation GameState($playerId:String!) {
    gameState(playerId: $playerId) {
        playerId,
        puzzleId,
        elapsedTime,
        name,
        openedHints,
        hints,
        wrongAnswers,
        status
    }
  }`;

const PAUSE_GAME=gql`mutation PauseGame($playerId:String!) {
    pauseGame(playerId: $playerId) {
        elapsedTime
        status
    }
  }`;

const CONTINUE_GAME=gql`mutation ContinueGame($playerId:String!) {
    continueGame(playerId: $playerId) {
        elapsedTime
        status
    }
  }`;

const client = new ApolloClient({link: createHttpLink({
        uri: "https://5c632nyibbbtrl52o2euamy2rq.appsync-api.eu-west-1.amazonaws.com/graphql",
        headers: { 'x-api-key': 'da2-m2iydcopuzffzpd5izlw4exh3e' },
        useGETForQueries: true}),
    cache: new InMemoryCache()
});

export const useFetchPuzzle = async (puzzleId: string) => {
    const response = await client.query({
        query: FETCH_PUZZLE,variables:{gameId: "rome", puzzleId: puzzleId}});

    //console.log(JSON.stringify(response));
    if (response.errors || !response.data.puzzle) {
        return { puzzleId: "-1", title: "Helaas", body: ["Dood punt bereikt..."],answerType:"DEADEND" };
    }
    return response.data.puzzle;
}

export const pauseGame= async (playerId: string) => {
    const result = await client.mutate({
        mutation: PAUSE_GAME, variables: { playerId: playerId }
    });

    if (result.errors) {
        console.log(result.errors);
    }

    return result.data?.pauseGame;
}

export const continueGame= async (playerId: string) => {
    const result = await client.mutate({
        mutation: CONTINUE_GAME, variables: { playerId: playerId }
    });

    if (result.errors) {
        console.log(result.errors);
    }

    return result.data?.continueGame;
}

export const gameState = async (playerId: string) => {
    const result = await client.mutate({
        mutation: GAME_STATE, variables: { playerId: playerId }
    });

    if (result.errors) {
        console.log(result.errors);
    }

    return result.data?.gameState;
}

export const startGame = async (playerId: string, name: string) => {
    const result = await client.mutate({
        mutation: START_GAME, variables: { gameId: "rome", playerId: playerId, name: name }
    });

    if (result.errors) {
        console.log(result.errors);
    }

    return result.data?.startGame;
}

export const registerHint = async (playerId: string, openedHints: number) => {
    console.log(JSON.stringify(startGame));
    const result = await client.mutate({
        mutation: REGISTER_HINT, variables: { gameId: "rome", playerId: playerId, openedHints: openedHints }
    });

    if (result.errors) {
        console.log(result.errors);
    }

    return result.data?.registerHint;
}

export const validatePuzzle = async (puzzleId: string, answer: string, playerId: string) => {
    const result = await client.mutate({
        mutation: VALIDATE_ANSWER, variables: {
            gameId: "rome",
            playerId: playerId,
            puzzleId: puzzleId,
            answer: answer.toLowerCase()
        }
    });

    if (result.errors) {
        //Something went wrong
        return;
    }
    return result.data?.validateAnswer;

}
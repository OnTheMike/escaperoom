import { ApolloClient, createHttpLink, gql, HttpLink, InMemoryCache } from "@apollo/client";
import { AnswerType, PuzzleProps } from "../shared/interfaces";

//const client = new ApolloClient({
//     uri: "https://5c632nyibbbtrl52o2euamy2rq.appsync-api.eu-west-1.amazonaws.com/graphql",
//     request:{
//     headers: {
//         'x-api-key': 'da2-m2iydcopuzffzpd5izlw4exh3e'
//     }},
//     cache: new InMemoryCache()
// });

const VALIDATE_ANSWER = gql` mutation ValidateAnswer($gameId: String!,$puzzleId:String!,$participantId:String!,$answer:String!) {
    validateAnswer(gameId: $gameId, participantId: $participantId, puzzleId: $puzzleId, answer: $answer)
        {
            correct
          nextPuzzleId
        }
  }
`;

const START_GAME = gql` mutation StartGame($gameId: String!,$participantId:String!,$name:String) {
    startGame(gameId: $gameId, participantId: $participantId, name: $name)
        {
          nextPuzzleId
        }
  }
`;

const FETCH_PUZZLE=gql`query GetPuzzle($gameId: String!, $puzzleId: String!){
    puzzle(gameId: $gameId, puzzleId: $puzzleId) {
        title
        body
        answerType
      }}`;

const client = new ApolloClient({link: createHttpLink({
        uri: "https://5c632nyibbbtrl52o2euamy2rq.appsync-api.eu-west-1.amazonaws.com/graphql",
        headers: { 'x-api-key': 'da2-m2iydcopuzffzpd5izlw4exh3e' },
        useGETForQueries: true}),
    cache: new InMemoryCache()
});

export const useFetchPuzzle = async (puzzleId: string) => {
    const response = await client.query({
        query: FETCH_PUZZLE,variables:{gameId: "rome", puzzleId: puzzleId}});

    console.log(JSON.stringify(response));
    if (response.errors || !response.data.puzzle) {
        return { puzzleId: "-1", title: "Helaas", body: "Dood punt bereikt..." };
    }
    return response.data.puzzle;
}
export const startGame = async (participantId: string, name: string) => {
    console.log(JSON.stringify(startGame));
    const result = await client.mutate({
        mutation: START_GAME, variables: { gameId: "rome", participantId: participantId, name: name }
    });

    if (result.errors) {
        console.log(result.errors);
    }

    return result.data?.startGame;
}

export const validatePuzzle = async (puzzleId: string, answer: string, participantId: string) => {


    const result = await client.mutate({
        mutation: VALIDATE_ANSWER, variables: {
            gameId: "rome",
            participantId: participantId,
            puzzleId: puzzleId,
            answer: answer
        }
    });

    if (result.errors) {
        //Something went wrong
        return;
    }
    return result.data?.validateAnswer;

}
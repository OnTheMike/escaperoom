import { ApolloClient, gql, InMemoryCache } from "@apollo/client";
import { relayStylePagination } from "@apollo/client/utilities";
import { AnswerType, PuzzleProps } from "../shared/interfaces";

const client = new ApolloClient({
    uri: "https://5c632nyibbbtrl52o2euamy2rq.appsync-api.eu-west-1.amazonaws.com/graphql",
    headers: {
        'x-api-key': 'da2-m2iydcopuzffzpd5izlw4exh3e'
    },
    cache: new InMemoryCache()
});

export const fetchPuzzle = async (puzzleId: string) => {
    const response = await client.query({
        query: gql`{
    puzzle(gameId: "rome", puzzleId: "${puzzleId}") {
        title
        body
        answerType
      }}`});

    console.log(JSON.stringify(response));
    if (response.error || !response.data.puzzle) {
        return { puzzleId: "-1", title: "Helaas", body: "Dood punt bereikt..." };
    }

    //const puzzleData:PuzzleProps={puzzleId:puzzleSource.puzzleId, title: puzzleSource.title, body: puzzleSource.body, answerType: (<any>AnswerType)[response.data.puzzle.answerType]}
    
    
    
    //puzzleData.answerType=AnswerType.START;
    //   switch(response.data.puzzle.answerType)
    //   {
    //       case "START":

    //           break;
    //   }
    return response.data.puzzle;
}
export const startGame = async () => {

}

export const validatePuzzle = async (puzzleId: string, answer: string) => {
    const result = await client.mutate({
        mutation: gql`{
        validateAnswer(answer:"${answer}",gameId: "rome",puzzleId:"${puzzleId}",participantId:"Mike")
        {
          correct
          nextPuzzleId
        }
    }`});
    if (result.errors) {
        //Something went wrong

        return;
    }

    return result.data;
}
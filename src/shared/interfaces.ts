export interface PuzzleProps  {
    puzzleId: string;
    title?: string;
    body?: string;
    answerType: string;
}

export enum AnswerType {
    INPUT="INPUT",
    NEXT="NEXT",
    START="START",
    FINISH="FINISH"
}

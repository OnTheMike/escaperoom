export interface PuzzleProps  {
    puzzleId: string;
    title?: string;
    body?: string[];
    answerType: string;
    hints?: string[];
}

export enum AnswerType {
    INTRO="INTRO",
    NEXT="NEXT",
    START="START",
    FINISH="FINISH",
    DEADEND="DEADEND"
}

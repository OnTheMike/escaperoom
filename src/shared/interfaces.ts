export interface PuzzleProps  {
    puzzleId: string;
    title?: string;
    body?: string[];
    answerType: string;
    hints?: string[];
}

export enum AnswerType {
    NONE="NONE",
    INTRO="INTRO",
    NEXT="NEXT",
    START="START",
    FINISH="FINISH",
    DEADEND="DEADEND"
}

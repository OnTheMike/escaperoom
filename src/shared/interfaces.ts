export interface PuzzleProps  {
    puzzleId: string;
    title?: string;
    body?: string[];
    answerType: string;
    question?: string;
    hints?: string[];
    navigation?: NavigationItem[];
}

export interface NavigationItem {
    text: string;
    puzzleId: string;
}

export enum AnswerType {
    NONE="NONE",
    INTRO="INTRO",
    NEXT="NEXT",
    START="START",
    FINISH="FINISH",
    DEADEND="DEADEND"
}

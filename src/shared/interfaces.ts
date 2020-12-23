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

export interface GameState {
    playerId: string;
    puzzleId: string;
    name?: string;
	status?: string;
	openedHints?: number;
	hints?: number;
	elapsedTime: number;
	wrongAnswers?: number;
}

export enum AnswerType {
    NONE="NONE",
    INTRO="INTRO",
    NEXT="NEXT",
    START="START",
    FINISH="FINISH",
    DEADEND="DEADEND"
}

export enum Status {
    PLAYING="PLAYING",
    PAUSED="PAUSED",
    FINISHED="FINISHED"
}

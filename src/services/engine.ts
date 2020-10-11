export const fetchPuzzle = async (puzzleId: string) => {
    switch (puzzleId) {
        case "1":
            return { puzzleId: "1", title: "Welkom op de weg naar Rome", body: "Je bent een boodschapper op weg met een belangrijke boodschap naar Rome." }
            break;
        case "2":
            return { puzzleId: "2", title: "Je bent op pad", body: "Je hebt je pakketje opgehaald en bent begonnen aan de lange wandeling naar Rome." }
            break;
    }
    return { puzzleId: "0", title: "Helaas", body: "Dood punt bereikt..." };
}

export const validatePuzzle = async (puzzleId: string, answer: string) => {
    if (answer === "test")
        return {correct: true, nextId:"2"};
    return {correct:false, nextId:""};
}
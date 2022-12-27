export type QuestionType = {
    id: number
    title: string
    possibleAnswers: string[]
    correctAnswerIndices: number[]
}

export type QuestionWrapper = {
    title: string
    questions: QuestionType[]
}
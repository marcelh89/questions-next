export type QuestionType = {
    id: number
    title: string
    possibleAnswers: string[]
    correctAnswers: number[]
}

export type QuestionWrapper = {
    title: string
    questions: QuestionType[]
}
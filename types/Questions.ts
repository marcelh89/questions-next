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

export type Answer = {
    question: QuestionType
    userAnswer: number[]
    valid: boolean
}

// localstorage

export type StoredAnswer = {
    id: number
    answers: Boolean[]
}
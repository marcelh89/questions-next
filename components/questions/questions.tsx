import Question from "./question";
import type {QuestionType} from "../../types/Questions";
import {FC, HTMLAttributes} from "react";


const Questions: FC<HTMLAttributes<HTMLDivElement> & { questions: QuestionType[] }> = ({ className,  questions }) => {

    return (
        <ul className={className}>
            {questions.map((question: QuestionType) => <Question key={`question-${question.id}`} question={question}/>)}
        </ul>
    )

    return <ul>data</ul>
}

export default Questions
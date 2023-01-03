import Question from "./question";
import type {QuestionType} from "../../types/Questions";
import {FC, HTMLAttributes} from "react";
import {QuestionWrapper} from "../../types/Questions";

const Questions: FC<HTMLAttributes<HTMLDivElement> & QuestionWrapper> = ({ className,  questions, title }) => {

    return (
        <ul className={className}>
            {questions.map((question: QuestionType) => <Question title={title} key={`question-${question.id}`} question={question}/>)}
        </ul>
    )

    return <ul>data</ul>
}

export default Questions
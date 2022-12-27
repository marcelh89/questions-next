import Question from "./question";
import type {QuestionType} from "../../types/Questions";


export default function Questions({questions}: { questions: QuestionType[] }) {

    return (
        <ul>
            {questions.map((question: QuestionType) => <Question key={`question-${question.id}`} question={question}/>)}
        </ul>
    )

    return <ul>data</ul>
}
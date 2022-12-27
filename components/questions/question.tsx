import type {QuestionType} from "../../types/Questions";

export type QuestionProps = {
    question: QuestionType
}


export default function Question(props: QuestionProps) {

    const {id, title, possibleAnswers, correctAnswers} = props.question;

    const getComponent = (id:  number, title: string, possibleAnswer: string) => {
        if(correctAnswers.length === 1){
            return (
                <>
                    <input type="checkbox"></input>
                    <label htmlFor="html">{possibleAnswer}</label>
                </>
            )
        }
        else if (correctAnswers.length > 1){
            return (
                <>
                    <input type="radio" name="radiogroup"></input>
                    <label htmlFor="html">{possibleAnswer}</label>
                </>
            )
        }
    }

    return (
        <div>
            <h2>{title}</h2>
            <ul>
                {possibleAnswers.map((possibleAnswer, idx) => <li key={`possibleAnswer-${id}-${idx}`}>{getComponent(id, title, possibleAnswer)}</li>)}
            </ul>
        </div>
    )

}
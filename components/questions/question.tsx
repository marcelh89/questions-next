import type {QuestionType} from "../../types/Questions";

export type QuestionProps = {
    question: QuestionType
}


export default function Question(props: QuestionProps) {

    const {id, title, possibleAnswers, correctAnswerIndices} = props.question;

    const getComponent = (id, title, possibleAnswer) => {
        if(correctAnswerIndices.length === 1){
            return (
                <>
                    <input type="checkbox" id={id} name={id}></input>
                    <label htmlFor="html">{possibleAnswer}</label>
                </>
            )
        }
        else if (correctAnswerIndices.length > 1){
            return (
                <>
                    <input type="radio" id={id} name={id}></input>
                    <label htmlFor="html">{possibleAnswer}</label>
                </>
            )
        }
    }

    return (
        <div>
            <h2>{title}</h2>
            <ul>
                {possibleAnswers.map(possibleAnswer => <li>{getComponent(id, title, possibleAnswer)}</li>)}
            </ul>
        </div>
    )

}
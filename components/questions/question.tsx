import type {Answer, QuestionType} from "../../types/Questions";
import {useAtom} from "jotai";
import {answersAtom} from "../../store/questions";
import {ChangeEvent, useState} from "react";
import styles from '../../styles/Questions.module.css'


export type QuestionProps = {
    question: QuestionType
}


export default function Question(props: QuestionProps) {

    const {id: questionId, title, possibleAnswers, correctAnswers} = props.question;
    const [answers, setAnswers] = useAtom(answersAtom)
    const [solutionShown, setSolutionShown] = useState(false);

    const answer: Answer = answers[questionId];

    console.log("answers", answers)
    console.log("answer", answer)


    const onChange = (type: string, event: ChangeEvent<HTMLInputElement>, answerId: number, possibleAnswer: string) => {
        console.log("checkbox changed", event.target.checked)
        console.log("checkbox changed", event, answerId, possibleAnswer)

        // add
        if (event.target.checked) {

            const newAnswer = {
                question: props.question,
                userAnswer: !answer || type === 'radio' ? [answerId] : [...answer.userAnswer, answerId],
                valid: false
            }

            console.log("newAnswer", newAnswer, newAnswer.userAnswer, newAnswer.valid)

            newAnswer.valid = newAnswer.userAnswer.length === correctAnswers.length && newAnswer.userAnswer.every((element) => {
                return correctAnswers.includes(element);
            });

            setAnswers({...answers, [questionId]: newAnswer})

        } else {

            // delete if is only one answer left
            if (answer.userAnswer.length === 1) {
                // TODO only delete current question from state
                setAnswers({})
            } else {
                const newAnswer = {...answer}
                newAnswer.userAnswer = answer.userAnswer.filter((id) => id !== answerId)
                newAnswer.valid = newAnswer.userAnswer.length === correctAnswers.length && newAnswer.userAnswer.every((element) => {
                    return correctAnswers.includes(element);
                });

                setAnswers({
                    ...answers, ...{
                        [questionId]: newAnswer
                    }
                })
            }

        }

    }


    const getComponent = (id: number, title: string, possibleAnswer: string) => {
        if (correctAnswers.length > 1) {
            return (
                <>
                    <input type="checkbox" id={id.toString()}
                           onChange={(event) => onChange('checkbox', event, id, possibleAnswer)}></input>
                    <label htmlFor="html">{possibleAnswer}</label>
                </>
            )
        } else if (correctAnswers.length === 1) {
            return (
                <>
                    <input type="radio" id={id.toString()} name="radiogroup"
                           onChange={(event) => onChange('radio', event, id, possibleAnswer)}></input>
                    <label htmlFor={id.toString()}>{possibleAnswer}</label>
                </>
            )
        }
    }

    return (
        <>
            <div>
                <h2>{title}</h2>
                <ul>
                    {possibleAnswers.map((possibleAnswer, idx) => (
                        <li
                            className={solutionShown && correctAnswers.includes(idx) ? styles.solution: ''}
                            key={`possibleAnswer-${questionId}-${idx}`}>{getComponent(idx, title, possibleAnswer)}
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <button onClick={() => setSolutionShown(!solutionShown)}>Toggle Solution</button>
            </div>
        </>
    )

}
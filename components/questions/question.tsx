import type {Answer, QuestionType} from "../../types/Questions";
import {useAtom} from "jotai";
import {answersAtom} from "../../store/questions";
import {ChangeEvent, useState} from "react";
import styles from '../../styles/Questions.module.css'
import {StoredAnswer} from "../../types/Questions";


export type QuestionProps = {
    title: string
    question: QuestionType
}

export default function Question(props: QuestionProps) {

    const {id: questionId, title, possibleAnswers, correctAnswers} = props.question;
    const [answers, setAnswers] = useAtom(answersAtom)
    const [solutionShown, setSolutionShown] = useState(false);
    const localStorageKey =  props.title.toLowerCase() + "correctness"

    const answer: Answer = answers[questionId];

    const onChange = (type: string, event: ChangeEvent<HTMLInputElement>, answerId: number, possibleAnswer: string) => {
        // add
        if (event.target.checked) {

            const newAnswer = {
                question: props.question,
                userAnswer: !answer || type === 'radio' ? [answerId] : [...answer.userAnswer, answerId],
                valid: false
            }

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

    // TODO get from local storage
    const correctnessInPercent = () => {

        let correctness = 0
        const storedAnswersFromLS = window.localStorage.getItem(localStorageKey)
        let storedAnswers: StoredAnswer[]
        if (storedAnswersFromLS) {
            storedAnswers = JSON.parse(storedAnswersFromLS);
            if (storedAnswers) {
                const storedAnswer = storedAnswers.find(answer => answer?.id === questionId)
                if (storedAnswer) {
                    const correctAnswers = storedAnswer.answers.filter((value) => {
                        return value === true;
                    }).length
                    correctness = Math.round(correctAnswers / storedAnswer.answers.length * 100)
                }

            }

        }

        return correctness
    };

    const writeToLocalStorage = () => {

        const storedAnswersFromLS = window.localStorage.getItem(localStorageKey)
        let storedAnswers: StoredAnswer[]
        if (!storedAnswersFromLS) {
            window.localStorage.setItem(localStorageKey, JSON.stringify([{
                id: props.question.id,
                answers: [Boolean(answer?.valid)]
            }]))
        } else {
            storedAnswers = JSON.parse(storedAnswersFromLS);
            if (storedAnswers?.length) {
                let storedAnswer = storedAnswers.find(answer => answer?.id === questionId)
                if (storedAnswer) {
                    storedAnswer.answers = [...storedAnswer.answers, ...[Boolean(answer?.valid)]]
                    if (storedAnswer.answers.length > 3) {
                        storedAnswer.answers = storedAnswer.answers.slice(storedAnswer.answers.length - 3, storedAnswer.answers.length)
                    }
                } else {
                    storedAnswers.push({id: props.question.id, answers: [Boolean(answer?.valid)]})
                }

                window.localStorage.setItem(localStorageKey, JSON.stringify(storedAnswers))
            }
        }
    }

    const checkCorrectness = () => {
        const correctness: number = correctnessInPercent()
        if (correctness === 0) return `${correctness}% correct may the force be with you`
        return correctness < 100 ? `${correctness}% correct - give it a 2nd try` : `${correctness}% correct - skip that`
    }

    return (
        <>
            <div>
                <h2>{title}</h2>
                <ul>
                    {possibleAnswers.map((possibleAnswer, idx) => (
                        <li
                            className={solutionShown && correctAnswers.includes(idx) ? styles.solution : ''}
                            key={`possibleAnswer-${questionId}-${idx}`}>{getComponent(idx, title, possibleAnswer)}
                        </li>
                    ))}
                </ul>
            </div>
            <div className={styles.actions}>
                <button onClick={() => {
                    setSolutionShown(!solutionShown)
                    writeToLocalStorage()
                }}>Toggle Solution
                </button>
                <p>{checkCorrectness()}</p>
            </div>
        </>
    )

}
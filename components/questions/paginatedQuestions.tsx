import {createRef, HTMLAttributes, useEffect, useRef, useState} from "react";

import type {FC} from "react"
import Questions from "./questions";
import ReactPaginate from "react-paginate";
import {QuestionWrapper, StoredAnswer} from "../../types/Questions";
import styles from '../../styles/Questions.module.css'


type PaginatedQuestionsProps = {
    itemsPerPage: number,
    data: QuestionWrapper
}

const PaginatedQuestions: FC<PaginatedQuestionsProps & HTMLAttributes<HTMLDivElement>> = ({
                                                                                              className,
                                                                                              itemsPerPage,
                                                                                              data
                                                                                          }) => {

    const [hideSuccessful, setHideSuccessful] = useState(false);
    const [answeredWrong, setAnsweredWrong] = useState(false);
    const [questions, setQuestions] = useState(data.questions)

    // Here we use item offsets; we could also use page offsets
    // following the API or data you're working with.
    const [itemOffset, setItemOffset] = useState(0);

    // Simulate fetching items from another resources.
    // (This could be items from props; or items loaded in a local state
    // from an API endpoint with useEffect and useState)
    const endOffset = itemOffset + itemsPerPage;

    let currentQuestions =
        questions.slice(itemOffset, endOffset)

    const pageCount = Math.ceil(questions.length / itemsPerPage);

    // Invoke when user click to request another page.
    const handlePageClick = (event: { selected: number }) => {
        const newOffset = (event.selected * itemsPerPage) % questions.length;
        setItemOffset(newOffset);
    };

    const reset = () => {
        const localStorageKey = data.title.toLowerCase() + "correctness"
        localStorage.removeItem(localStorageKey)
        setQuestions(data.questions)
    }

    useEffect(() => {

        const localStorageKey = data.title.toLowerCase() + "correctness"
        const storedAnswersFromLS = window.localStorage.getItem(localStorageKey)
        if (storedAnswersFromLS) {
            const answers: StoredAnswer[] = JSON.parse(storedAnswersFromLS)
            const correctAnsweredQuestionIds = answers?.length ? answers.filter((answer) => {
                const correct = answer.answers.filter((value) => {
                    return value === true;
                }).length
                const wrong = answer.answers.filter((value) => {
                    return value === false;
                }).length
                return correct && !wrong
            }).map(question => question.id) : []

            const wrongAnsweredQuestionIds = answers?.length ? answers.filter((answer) => {
                return answer.answers.filter((value) => {
                    return value === false;
                }).length
            }).map(question => question.id) : []

            let filtered = data.questions;

            if (hideSuccessful) {
                filtered = data.questions.filter(question => !correctAnsweredQuestionIds.includes(question.id))
            }

            if (answeredWrong)
                filtered = data.questions.filter(question => wrongAnsweredQuestionIds.includes(question.id))

            setQuestions(filtered)
        }

    }, [hideSuccessful, answeredWrong, reset])


    return (
        <>

            <h1>{data.title}</h1>
            <hr/>
            <div className={styles.menu}>
                <ReactPaginate
                    className={styles.pagination}
                    breakLabel="..."
                    nextLabel="next >"
                    onPageChange={handlePageClick}
                    pageRangeDisplayed={5}
                    pageCount={pageCount}
                    previousLabel="< previous"
                />

            </div>

            <hr/>

            <div className={styles.submenu}>

                <input id="hide1" type={"checkbox"} onChange={(event) => setHideSuccessful(event.target.checked)}
                       value={hideSuccessful.toString()} disabled={answeredWrong}/>
                <label htmlFor="hide1">Hide successful</label>

                <input id="hide2" type={"checkbox"} onChange={(event) => setAnsweredWrong(event.target.checked)}
                       value={answeredWrong.toString()} disabled={hideSuccessful}/>
                <label htmlFor="hide2">Answered wrong</label>

            </div>


            <hr/>
            {!currentQuestions.length && (
                <>
                    <h1>You&apos;re done with the question pack {data.title}</h1>
                    <button onClick={reset}>Reset Answers</button>
                </>
            )
            }
            <Questions title={data.title} className={styles.questions} questions={currentQuestions}/>

        </>
    );
}

export default PaginatedQuestions;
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
    console.log("hideSuccessful", hideSuccessful)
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
        const localStorageKey =  data.title.toLowerCase() + "correctness"
        localStorage.removeItem(localStorageKey)
        setQuestions(data.questions)
    }

    useEffect(() => {

        const localStorageKey = data.title.toLowerCase() + "correctness"
        const storedAnswersFromLS = window.localStorage.getItem(localStorageKey)
        if(storedAnswersFromLS){
            const answers: StoredAnswer[] = JSON.parse(storedAnswersFromLS)
            const correctAnsweredQuestionIds = answers?.length ? answers.filter((answer) => {
                return answer.answers.filter((value) => {
                    return value === true;
                }).length
            }).map(question => question.id) : []
            console.log("correctAnsweredQuestions", correctAnsweredQuestionIds)

            if(hideSuccessful){
                setQuestions(data.questions.filter(question => !correctAnsweredQuestionIds.includes(question.id)))
            } else {
                setQuestions(data.questions)
            }
        }

    }, [hideSuccessful, reset])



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

                <input id="hide" type={"checkbox"} onChange={(event) => setHideSuccessful(event.target.checked)}
                       value={hideSuccessful.toString()}/>
                <label htmlFor="hide"> Hide successful</label>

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
import {createRef, HTMLAttributes, ReactElement, Ref, useEffect, useRef, useState} from "react";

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

    const navRef: Ref<any> = useRef(0)

    const [filter, setFilter] = useState('');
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
        setFilter("")
    }

    useEffect(() => {

        const localStorageKey = data.title.toLowerCase() + "correctness"
        const storedAnswersFromLS = window.localStorage.getItem(localStorageKey)
        if (storedAnswersFromLS) {
            const answers: StoredAnswer[] = JSON.parse(storedAnswersFromLS)

            const answeredQuestionIds = answers?.length ? answers.map(question => question.id) : []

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

            let filtered;

            switch (filter) {
                case 'hide_successful':
                    filtered = data.questions.filter(question => !correctAnsweredQuestionIds.includes(question.id))
                    break;
                case 'show_successful':
                    filtered = data.questions.filter(question => correctAnsweredQuestionIds.includes(question.id))
                    break;
                case 'answered_wrong':
                    filtered = data.questions.filter(question => wrongAnsweredQuestionIds.includes(question.id))
                    break;
                case 'answered':
                    filtered = data.questions.filter(question => answeredQuestionIds.includes(question.id))
                    break;
                case 'unanswered':
                    filtered = data.questions.filter(question => !answeredQuestionIds.includes(question.id))
                    break;
                default:
                    filtered = data.questions
            }

            setQuestions(filtered)

            // dirty fix to reset index of ReactPaginate
            navRef.current.setState({selected: 0})
            handlePageClick({selected: 0})
        }

    }, [filter])


    return (
        <>

            <h1>{data.title}</h1>
            <hr/>
            <div className={styles.menu}>
                <ReactPaginate
                    ref={navRef}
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

                <label htmlFor="filter">Filter by:</label>

                <select name="filter" id="filter" onChange={(event) => setFilter(event.target.value)}>
                    <option value="">None</option>
                    <option value="hide_successful">Hide Successful</option>
                    <option value="show_successful">Show Successful</option>
                    <option value="answered_wrong">Answered wrong</option>
                    <option value="unanswered">Unanswered</option>
                    <option value="answered">Answered</option>
                </select>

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
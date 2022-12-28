import {HTMLAttributes, useState} from "react";

import type {FC} from "react"
import Questions from "./questions";
import ReactPaginate from "react-paginate";
import {QuestionWrapper} from "../../types/Questions";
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
    // Here we use item offsets; we could also use page offsets
    // following the API or data you're working with.
    const [itemOffset, setItemOffset] = useState(0);

    // Simulate fetching items from another resources.
    // (This could be items from props; or items loaded in a local state
    // from an API endpoint with useEffect and useState)
    const endOffset = itemOffset + itemsPerPage;
    console.log(`Loading items from ${itemOffset} to ${endOffset}`);
    const currentQuestions = data.questions.slice(itemOffset, endOffset);
    const pageCount = Math.ceil(data.questions.length / itemsPerPage);

    // Invoke when user click to request another page.
    const handlePageClick = (event: { selected: number }) => {
        const newOffset = (event.selected * itemsPerPage) % data.questions.length;
        console.log(
            `User requested page number ${event.selected}, which is offset ${newOffset}`
        );
        setItemOffset(newOffset);
    };

    return (
        <>
            <h1>{data.title}</h1>
            <hr />
            <ReactPaginate
                className={styles.pagination}
                breakLabel="..."
                nextLabel="next >"
                onPageChange={handlePageClick}
                pageRangeDisplayed={5}
                pageCount={pageCount}
                previousLabel="< previous"
            />
            <hr />
            <Questions className={styles.questions} questions={currentQuestions}/>

        </>
    );
}

export default PaginatedQuestions;
import useSWR from 'swr'
import {useState} from "react";
import Question from "./question";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function Questions() {

    const {data, error, isLoading} = useSWR('/api/questions', fetcher)
    const [answers, setAnswers] = useState({})


    if (error) return error
    if (isLoading) return <div>Loading...</div>


    return (
        <>
            <h1>{data.title}</h1>
            <ul>
                {data.questions.map(d => <Question {...d} />)}
            </ul>
        </>
    )

    return <ul>data</ul>
}
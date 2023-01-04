import Head from "next/head";
import useSWR from "swr";
import {useRouter} from 'next/router'
import PaginatedQuestions from "../../components/questions/paginatedQuestions";
import styles from '../../styles/Questions.module.css'

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function QuestionsPage() {

    const router = useRouter()
    const {id} = router.query

    const {data, error, isLoading} = useSWR(id ? `/api/questions/${id}` : null, id ? fetcher : null)

    if (error) return (
        <p>Error</p>
    )
    if (!data || isLoading) return <div>Loading...</div>

    return (
        <main className={styles.main}>
            <PaginatedQuestions itemsPerPage={1} data={data}/>
        </main>
    )
}
import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
    return (
        <main className={styles.main}>
            <a href={"/questions/heroku-architect"}><img
                src="/images/architect.png"
                width="128" height="128"/></a>

            <a href={"/questions/heroku-developer"}><img
                src="/images/developer.png"
                width="128" height="128"/></a>

            <a href={"/questions/heroku-developer-exam"}><img
                src="/images/exam.png"
                width="128" height="128"/></a>

            <img
                className={styles.blurred}
                src="/images/other.png"
                width="128" height="128"></img>

        </main>
    )
}

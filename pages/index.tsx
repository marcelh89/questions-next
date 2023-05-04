import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
    return (
        <main className={styles.main}>
            <a  href={"/questions/heroku-architect"}><img
                src="/images/heroku_architect.png"
                width="128" height="128"/></a>

            <a href={"/questions/heroku-developer"}><img
                src="/images/accredited-heroku-developer.png"
                width="128" height="128"/></a>

            <a className="flex" href={"/questions/heroku-developer-exam"}><img
                src="/images/accredited-heroku-developer-exam.png"
                width="128" height="128"/></a>

            <a className="flex" href={"/questions/sfmobile-acc-prof"}><img
                src="/images/accredited-mobile.png"
                width="128" height="128"/></a>

            <img
                className={styles.blurred}
                src="/images/other.png"
                width="128" height="128"></img>

        </main>
    )
}

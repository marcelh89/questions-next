import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
    return (
        <main className={styles.main}>
            <a href={"/questions/heroku-architect"}><img
                src="https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Heroku%20Architect.png"
                width="128" height="128"/></a>

            <a href={"/questions/heroku-developer"}><img
                src="https://images.credly.com/size/220x220/images/f4fae945-7f80-4d08-8f62-55ca93bba5aa/image.png"
                width="128" height="128"/></a>

            <a href={"/questions/heroku-developer-exam"}><img
                src="https://images.credly.com/size/220x220/images/f4fae945-7f80-4d08-8f62-55ca93bba5aa/image.png"
                width="128" height="128"/></a>

            <img
                className={styles.blurred}
                src="https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Platform-Developer-I.png"
                width="128" height="128"></img>

        </main>
    )
}

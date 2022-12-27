// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type {NextApiRequest, NextApiResponse} from 'next'
import {QuestionType, QuestionWrapper} from "../../types/Questions";

// function readQuestionsFromFile(file) {
//
//     let questions = []
//
//     try {
//         const data = fs.readFileSync(file, 'utf8');
//         questions = data.split("---\n").map(questionData => {
//             const [question, possibleAnswers, correctAnswerIndices] = questionData.split("\n")
//             return {
//                 question,
//                 possibleAnswers: possibleAnswers.split("|"),
//                 correctAnswerIndices: correctAnswerIndices.split("|")
//             }
//         })
//
//
//     } catch (err) {
//         console.error(err);
//     }
//
//     return questions;
//
// }
//
// async function readQuestions(url) {
//
//     return fetch(url)
//         .then(res => res.json())
//         .then(data => {
//             console.log("data", data)
//
//             const questions = data.split("---\n").map(questionData => {
//                 const [question, possibleAnswers, correctAnswerIndices] = questionData.split("\n")
//                 return {
//                     question,
//                     possibleAnswers: possibleAnswers.split("|"),
//                     correctAnswerIndices: correctAnswerIndices.split("|")
//                 }
//             })
//
//             console.log("questions", questions)
//
//             return questions;
//         }).catch(error => {
//             console.error(error)
//         })
//
// }

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<QuestionWrapper>
) {
    const questions: QuestionType[] = [
        {
            id: 0,
            title: "Which two conventions of the Heroku platform reflect the Twelve-Factor methodology’s recommendation to \"execute the app as one or more stateless processes?\" (Choose two.)",
            possibleAnswers: [
                "Log messages from each of an app’s dynos are kept separate from each other.",
                "Heroku apps define process types in a Procfile.",
                "A Heroku app’s config vars are deleted on deploys and app restarts.",
                "Dynos have an ephemeral filesystem."
            ],
            correctAnswers: [1,2]
        },
        {
            id: 1,
            title: "A client’s Heroku web application displays data that is fetched from a back-end file storage system. The client now wants this data to be viewable, but not editable, from their Salesforce org.\n" +
                "Which recommendation should an Architect make in this scenario?",
            possibleAnswers: [
                "Replicate the files to tables in a Heroku Postgres database, and use Heroku Connect to synchronize the tables to the Salesforce org.",
                "Store all file URLs in a Heroku Postgres table, and use Heroku Connect to synchronize the table to the Salesforce org.",
                "Replicate the files to tables in a Heroku Postgres database, and use Heroku External Objects to expose the tables to the Salesforce org.",
                "Replicate the files to the application’s local filesystem, and use worker dynos to periodically sync them to the Salesforce org."
            ],
            correctAnswers: [2]
        },
        {
            id: 2,
            title: "When creating a Private Space, what is a valid reason to specify a region other than the default region?",
            possibleAnswers: [
                "Private Spaces restrict inbound traffic to the current region.",
                "Heroku pricing varies by region.",
                "Running an application closer to its intended users can reduce latency.",
                "Available compute resources vary by region."
            ],
            correctAnswers: [2]
        },
        {
            id: 3,
            title: "A customer’s IT department will not allow VPN access through their on-premise gateway. Users need to be able to access trusted Heroku applications only when they are in the office. These applications are deployed to a Heroku Private Space. Which two Private Spaces features should an Architect recommend to enable on-premise users to gain the access they need? (Choose two.)",
            possibleAnswers: [
                "Stable outbound IP addresses",
                "VPC peering",
                "Internal routing",
                "Trusted IP ranges"
            ],
            correctAnswers: [0,3]
        },
        {
            id: 4,
            title: "Universal Containers (UC) is opening offices in Japan and Germany. This will allow them to serve new customers in Asia and in Europe. UC is concerned about application latency for their new customers, especially because the app serves large amounts of dynamic content. Which Heroku Enterprise feature should an Architect recommend to alleviate this concern?",
            possibleAnswers: [
                "Create Salesforce orgs in each region and use Heroku Connect to link them.",
                "Deploy instances of their applications into Private Spaces in Tokyo and Frankfurt.",
                "Deploy a globally-distributed CDN in front of the application.",
                "Create a Heroku Pipeline to mirror the app and its data in each region."
            ],
            correctAnswers: [1]
        },
    ]

    const questionPack: QuestionWrapper = {
        title: "Heroku Developer Accredited Professional",
        questions
    }

    //console.log("questions", questionPack)
    res.status(200).json(questionPack)

}

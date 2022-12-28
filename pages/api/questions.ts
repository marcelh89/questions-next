// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type {NextApiRequest, NextApiResponse} from 'next'
import {QuestionType, QuestionWrapper} from "../../types/Questions";
import * as fs from "fs";
import path from "path";
const {EOL} = require('os');

function readQuestionsFromFile(file: string): QuestionWrapper {

    let questions: QuestionType[] = []

    try {
        const data = fs.readFileSync(file, 'utf8');
        const [title, content] = data.split("==="+EOL)

        questions = content.split("---------------------"+EOL).map((questionData, id) => {
            const [title, answerCount, ...rest] = questionData.split(EOL)

            return {
                id,
                title,
                possibleAnswers: rest.slice(0, parseInt(answerCount)).map((answer) => answer),
                correctAnswers: rest[parseInt(answerCount)].split(",").map(c => parseInt(c))
            }
        })

        return {
            title,
            questions
        };


    } catch (err) {
        console.error(err);
    }

    throw new Error('Error reading file');

}

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<QuestionWrapper>
) {
    const questionsPath = path.join(process.cwd(), 'pages/api/questions.txt');
    console.log("questionsPath", questionsPath)
    const questionPack: QuestionWrapper = readQuestionsFromFile(questionsPath)
    res.status(200).json(questionPack)
}

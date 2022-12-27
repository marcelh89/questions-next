

export default function Question({question, possibleAnswers, correctAnswerIndices }) {

    const getComponent = (correctAnswerIndices, possibleAnswer, id) => {
        if(correctAnswerIndices.length === 1){
            return (
                <>
                    <input type="checkbox" id={id} name={id}></input>
                    <label htmlFor="html">{possibleAnswer}</label>
                </>
            )
        }
        else if (correctAnswerIndices.length > 1){
            return (
                <>
                    <input type="radio" id={id} name={id}></input>
                    <label htmlFor="html">{possibleAnswer}</label>
                </>
            )
        }
    }

    return (
        <div>
            <h2>{question}</h2>
            <ul>
                {possibleAnswers.map(possibleAnswer => <li>{getComponent(correctAnswerIndices, possibleAnswer)}</li>)}
            </ul>
        </div>
    )

}
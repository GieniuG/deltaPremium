let answers={}
async function prepTextQuiz(){
    console.log("prepared")
    let url = getJsonpUrl()
    let data = await getInitpar(url)
    data = decodeURIComponent(data.replaceAll("%0A","\\n"))
    console.log(data)
    ans=[...data.matchAll(/answer\d+=(.*?)&/gm)].map(x=>x[1])
    ques=[...data.matchAll(/question\d+=text\|(.*?)\|/gm)].map(x=>x[1])
    console.log(ans,ques)
    ques.forEach((q,idx)=>answers[q]=ans[idx])
    console.log(answers)
}

function textQuizHelper(){
    let question = document.querySelector("h3 div").childNodes[0].textContent.replaceAll("\n","\\n")
    let input = document.querySelector("#eingabe")
    input.value=answers[question]
    answers[question]="AA"
    console.log(answers)
}
function textQuizSolver(){
    while(!document.querySelector("#AppClientFeedbackPanel")){
        textQuizHelper();
        for(i=0;i<2;i++){
            let click=new MouseEvent("click",{bubbles:true})
            document.querySelector("#checkSolutionBtn").dispatchEvent(click)
        }
    }
}

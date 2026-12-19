let anwsers={}
function solveCurrent(){
    let q=document.querySelector("#question span").innerText
    console.log(q)
    document.querySelectorAll(".card").forEach(card=>{
        console.log("checking:",anwsers[q],"against:",card.innerText)
        if(anwsers[q].includes(card.innerText)){
            let select = new MouseEvent("click",{bubbles:true})
            card.querySelector(".card-select").dispatchEvent(select);
        }
    })
}
function matchingHelper(){
    solveCurrent();
}
function matchingSolver(){
    while(!document.querySelector("#AppClientFeedbackPanel")){
        solveCurrent();
        let button=document.querySelector("#checkSolutionBtn")
        for(i=0;i<2;i++){
            let click = new MouseEvent("click",{bubbles:true})
            button.dispatchEvent(click)
        }
    }
}
async function prepMatching(){
    url = getJsonpUrl()
    data = await getInitpar(url)
    data=decodeURIComponent(data.replaceAll("%7C","").replaceAll("%0A","")) //7C and 0A broke things so its best to remove them for now
    console.log(data)
    a=data.split(/question\d+=text/)    //separate questions
    a.shift()
    anwsers={}
    a.forEach(e=>{
        temp=e.split(/&answer\d+_\d+=text/) //separate answers
        console.log(temp)
        temp.forEach(text=>{
            res = text.match(/(.*?)right\d+_\d+=true/)
            if(res){
                anwsers[temp[0].trim()]=res[1].replaceAll("0&","").trim()
            }
        })
    })
    console.log(anwsers)
}


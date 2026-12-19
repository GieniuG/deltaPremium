a=[]
async function prepTable(){
    let url = getJsonpUrl()
    let data = await getInitpar(url)
    data=decodeURIComponent(data)
    console.log(data)
    a=data.split("&").filter(e=>e.match(/content/)).map(e=>e.match(/=(.*)/)[1])
}
function tableSolver(){
    let cells=document.querySelectorAll(".tableCell")
    a.forEach((e,idx) => {
        let input=cells[idx].querySelector("input")
        if(input){
            input.value = e
        }
    });
}

let prepLock_table=false
function tableHelper(){
    if(!prepLock_table){
        prepLock_table=true
        document.querySelectorAll(".tableCell").forEach((el,idx)=>{
            el.addEventListener("click",()=>{
                if(showHelp){
                    document.querySelector("#tab").classList.remove("helpActive")
                    toggleHelp()
                    el.querySelector("input").value=a[idx]
                }
            })
        })
    }
    if(showHelp)
        document.querySelector("#tab").classList.add("helpActive")
    else 
        document.querySelector("#tab").classList.remove("helpActive")
}

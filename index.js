const form = document.getElementById("voting")

form.addEventListener("submit", handleFormSubmit)

let bjpVoteCount = 0;
let congVoteCount = 0;
let aapVoteCount = 0;

function handleFormSubmit(event){
    event.preventDefault()
    console.log("form submitted")

    const partyName = event.target.parties.value
    const voterName = event.target.voterName.value

    console.log(partyName)
    console.log(voterName)

    if(partyName==="bjp"){
        bjpVoteCount++;
        const bjpHeading = document.getElementById("bjp")
        const bjpHeadingul = document.getElementById("bjpul")
        bjpHeading.textContent = `BJP : ${bjpVoteCount}`
        const li = document.createElement("li")
        li.textContent = voterName
        bjpHeadingul.appendChild(li)
    }

    else if(partyName==="cng"){
        congVoteCount++;
        const bjpHeading = document.getElementById("cng")
        const bjpHeadingul = document.getElementById("cngul")
        bjpHeading.textContent = `Congress : ${congVoteCount}`
        const li = document.createElement("li")
        li.textContent = voterName
        bjpHeadingul.appendChild(li)
    }

    else if(partyName==="aap"){
        aapVoteCount++;
        const bjpHeading = document.getElementById("aap")
        const bjpHeadingul = document.getElementById("aapul")
        bjpHeading.textContent = `AAP : ${aapVoteCount}`
        const li = document.createElement("li")
        li.textContent = voterName
        bjpHeadingul.appendChild(li)
    };


}

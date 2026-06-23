let send_button= document.querySelector(".send");
let name='jj'
let history={
    gcname:'Group Chat #1',
    chat:{

    }

}
let users= {
    'mythos':{
        stats: {
            innocence: '50%',
            annoying: '75%',
            friendliness:'25%',
            angry:'50%',
            wannabecool:'99%'

        }
    },
    'hercules':{
        stats: {
            innocence: '80%',
            annoying: '15%',
            friendliness:'85%',
            angry:'5%',
            wannabecool:'2%'

        }
    },
    'methyl':{
        stats: {
            innocence: '0%',
            annoying: '0%',
            friendliness:'50%',
            angry:'75%',
            wannabecool:'10%'

        }
    }
}
let userslist= ['mythos','hercules','methyl']

let user_total_messages=0
let total_messages=0
send_button.addEventListener("click",()=>{
    let user_text= document.querySelector(".userinput").value;

    process(user_text,name)

    document.querySelector(".userinput").value=''
})
function whomessages(text){
    let rand=randomguy()
    istyping(true,rand)
    console.log(rand)
    startAIchat(text,rand)



}
function randomguy(){
    return userslist[Math.floor(Math.random()*userslist.length)];
}
function startAIchat(text,rand){
    setTimeout(()=>{letAIknow(text,rand)},Math.floor(Math.random()*5000));

}

function process(text,by){

    history.chat[`msg${total_messages}`]={
        message:`${text}`,
        sent_by:by
    }



    console.log(history)
    user_total_messages+=1
    total_messages+=1
    changeGUI()

    setTimeout(()=>{
        whomessages(text)
    },Math.floor(Math.random()*10000))
}

document.querySelector(".gcname").addEventListener("input",()=>{
    history.gcname= document.querySelector(".gcname").innerText
})

function changeGUI(){
    document.querySelector('.chatwindow').innerHTML=``
    for (let messagea in history.chat){
        createmessageblock(history.chat[messagea])
    }

}
function createmessageblock(message){
    let message_div= document.createElement('div')
    message_div.classList.add("message_div")
    let message_text= document.createElement('p')
    message_text.classList.add("message_text")
    message_text.innerText=`${message.sent_by}: ${message.message}`
    message_div.appendChild(message_text)



    document.querySelector('.chatwindow').appendChild(message_div)
}

async function letAIknow(text,userassigned){
    console.log(userassigned)
    let ai= 'gpt-5.5'
    let prompt=`You are roleplaying a character in a group chat with a user.
    \n\n your name is ${userassigned}
    \n\n Your stats are ${JSON.stringify(users[userassigned].stats)}.
     \n\n Your chat history is ${JSON.stringify(history)}
      \n\n 
        \n\n
        Be natural and continue conversation. You are allowed to engage with other characters aswell.
        If you feel like the user is not talking to you in any sense possible, shut up.
        if the user is really pissed off and asks you respectfully to go away, go away. do not respond anything. 
        If the user is disrespectfully telling you to go away, you have the right to fight.
        dont break character anyhow.
        Also please do not get 'over' and be cringe. dont use smiling emojis.
        Do not make it just about the user. engage with other people aswell.
        if chat history is empty, start conversation.
        do not be a bitch at the very start.
        do not be a fucker and make anyone the main character.
        
        `

    puter.ai.chat(prompt, {
        model: ai,
    }).then(response => {

        console.log(response.message.content)
        istyping(false)
        let words= response.message.content.split(' ')


        setTimeout(()=>{process(response.message.content,userassigned)},(words.length*200))




    });
}
function istyping(typing,user='none'){
    if (typing){
        document.querySelector('.istyping').style.display='block';
        document.querySelector('.istyping').innerText=`${user} is typing...`
    }else{
        document.querySelector('.istyping').innerText=''
        console.log('what')

    }
}
document.querySelector('.chatwindow').addEventListener('click', ()=>{
    let x= randomguy()

    istyping(true,x )

    letAIknow('',x)
})
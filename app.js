let h1 = document.getElementById("h1");
let span = document.getElementById("span");
let text = document.getElementById("text")
let btn = document.getElementById("btn")
let btn2 = document.getElementById("btn2")
let orqa = document.querySelector('.orqa')
setInterval(() => {
  let date = new Date();
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();
  let sec = seconds < 10 ? "0" + seconds : seconds;
  let min = minutes < 10 ? "0" + minutes : minutes;
  let hr = hours < 10 ? "0" + hours : hours;
  h1.innerHTML = `${hr}:${min}:${sec}`;

},1000)

  let date = new Date();
  let day = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();
  let mon = month < 10 ? "0" + month : month;
  let dy = day < 10 ? "0" + day : day;
  document.querySelector("span").innerHTML = `${dy}:${mon}:${year}`;

btn2.addEventListener( 'click', ()=>{
    text.classList.add('yoqot')

    btn.classList.remove('yoqot')
    orqa.classList.add('yoqot')
})
btn.addEventListener('click',()=>{
    text.classList.remove('yoqot')
    btn.classList.add('yoqot')
    orqa.classList.remove('yoqot')
}) 
orqa.addEventListener('click',()=>{
    text.classList.add('yoqot')

    btn.classList.remove('yoqot')
    orqa.classList.add('yoqot')
})
document.addEventListener('keydown', (enter)=>{
    if (enter.key == 'Enter'){
        text.classList.remove('yoqot')
       
    }
   

})
document.addEventListener('keydown',(alt)=>{
    if(alt.key == 'Alt'){
        
        text.classList.add('yoqot')
    }
})
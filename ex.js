const input=document .getElementById('todo')
const add=document .getElementById('add')
const ul=document .getElementById('ul');
const st=document .getElementById('status');
const remove=document .getElementById('remove');


let todo=[];
remove.style.display='none';

add.addEventListener('click' ,()=>{
   remove.style.display='block'

gene()
input.value=''
showData()
  
})

function gene(){
    if(input.value===''){return alert('inpuit void')}
    let task={
         date: new Date(),
        id:'',
        text:input.value,
        status:'pending'
    }
todo.push(task);
console.log(todo)

}
function toggel(index){
if (todo[index].status === 'done') {
    todo[index].status = 'pending'
    ul.classList.add('done');
    ul.classList.remove('pending');
} else if (todo[index].status === 'pending') {
     todo[index].status = 'done'
    ul.classList.add('pending');
    ul.classList.remove('done');
}

    showData()

}




function showData(){
     
    ul.innerHTML=''
    for(let i=0;i<todo.length ;i++){

      
 
       ul.innerHTML+=`
    <li class="task ${todo[i].status}">
        <p class="title">${todo[i].text}</p>
        <p class="date">${todo[i].date.toLocaleString()}</p>

    <button onclick='toggel(${i})' class="status">${todo[i].status}</button>`  
    }
   
    

   

}
remove.onclick=function (){
    todo=[];
    showData();
    remove.style.display='none';
}

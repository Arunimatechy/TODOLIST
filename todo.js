let todo=document.getElementById('todo')
let gallery=document.getElementById('gallery')
let btn=document.getElementById('btn')
let tasks=JSON.parse(localStorage.getItem('tasks')) || []






function addtodo(e){
e.preventDefault()

if(todo.value==''){
    return alert('section is not fill')
}

    let newtask={
        id:Date.now(),
        todos:todo.value,
        marked:false
        
    }

tasks.push(newtask)
console.log(tasks)
updatestorage()
clear()

render()
}
  

function updatestorage(){
    localStorage.setItem('tasks',JSON.stringify(tasks))
   
    

}
function render(){
    gallery.innerHTML = ''


        tasks.forEach((x)=>{

        let div = document.createElement('div')
        div.classList.add('item')
        
        div.innerHTML += `
        ${x.marked? `<p class="mark">${x.todos}</p>`: x.todos} 
        `
            div.addEventListener('click',() => {
if(x.marked==false){
    x.marked=true

    updatestorage()
    render()
}
else{
    x.marked=false;
    updatestorage()
    render()
}


             


            })
        div.innerHTML += `
            <img onclick="deleteitem(${x.id})" width="15" src="https://www.svgrepo.com/show/499592/close-x.svg" />
        `
        
            gallery.append(div)
    })

}

function deleteitem(id){


let ask = confirm("Do youb want to delete")
if(!ask){
    return
}
    tasks = tasks.filter((x) => {
        return x.id !== id
    })
    updatestorage()
    render()
}

function clear(){
    todo.value="";
}


btn.addEventListener('click',addtodo)
render()
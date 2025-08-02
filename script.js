
/* 

Features of to do list

1. Add a task
2.marks as completed
3.Delete a task
4.View all tasks
5.use Dom Manipulation


*/


const taskInput=document.querySelector("#taskInput")
const addTaskBtn=document.querySelector("#addTaskBtn")
 const taskList=document.querySelector("#taskList")


 addTaskBtn.addEventListener("click",()=>{

                const taskText= taskInput.value.trim()
//              //if textbox is empty then end the function
                if(taskText==="") return;
             //to create a list item
              const li=  document.createElement("li")


           const span= document.createElement("span")
           span.textContent=taskText
           span.addEventListener("click",()=>{

            span.classList.toggle("completed")
           })

           //create deletebtn
          const deleteBtn= document.createElement("button");
          deleteBtn.textContent="❌"
          deleteBtn.style.margin="10px"
          deleteBtn.style.backgroundColor="black"

          deleteBtn.addEventListener("click",()=>{
            li.remove();
          })

          li.appendChild(span)
          li.appendChild(deleteBtn)
          taskList.appendChild(li)



taskInput.value="";









 })         
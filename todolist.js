let taskform=document.getElementById('tsk-frm');
let taskinp=document.getElementById('tsk-ele');
let clearAllBtn = document.getElementById('clear-all');


let tasklist=localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')):[];

console.log(tasklist);

taskform.addEventListener('submit',function(env)
{
    env.preventDefault();
    let task=taskinp.value.trim();
    tasklist.unshift(task);
    localStorage.setItem('tasks',JSON.stringify(tasklist));

    displayTasks(tasklist);
    taskinp.value='';
    //console.log(task);
})

function displayTasks(tasks){
    if(tasks.length==0) 
    {
        document.getElementById('taskslist-ele').innerHTML='<p class="text-center text-muted">Add some notes here</p>'
        return;
    }
    let eachTask='';
    tasks.forEach((task,i) => {
        
        eachTask+=`<li class="list-group-item mt-3 border-dark">
                <span class="fw-bold ">${task}</span>
                <button  class='btn btn-light float-end ' onclick='deleteTask(${i})'>❌</button>
                <button  class='btn btn-light float-end me-2' onclick='updateTask(${i})'>✏️</button>
                </li>`
    });
    document.getElementById('taskslist-ele').innerHTML=eachTask;

}
displayTasks(tasklist);

function deleteTask(idx) {
   tasklist.splice(idx,1);
   localStorage.setItem('tasks',JSON.stringify(tasklist));
   displayTasks(tasklist);
}

function updateTask(idx){
    //alert(idx);
    taskinp.value=tasklist[idx];
    tasklist.splice(idx,1);
    localStorage.setItem('tasks',JSON.stringify(tasklist));
    displayTasks(tasklist);
}

function clearAll() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        tasklist = [];
        localStorage.removeItem('tasks');
        displayTasks(tasklist);
    }

}
/*taskform.addEventListener('submit',function(env)
{
    env.preventDefault();

    let task=document.getElementById('tsk-ele').value;
    let tasklist=[]

    tasklist.unshift(task);
    localStorage.setItem('tasks',tasklist);


    console.log(task);
})*/
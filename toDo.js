const prompt = require('prompt-sync')();
let tasks = [];

function showMenu(){
    console.log("To-Do-List");
    console.log("1. Add Task");
    console.log("2. view task");
    console.log("3. delete task");
    console.log("4. exit ");
    return prompt("choose an option!");
}

function addTasks(){
    let newTask = prompt("enter your task ");
    if (newTask.trim() === ""){
        console.log("task cannot be empty");
        return;
    }
    tasks.push(newTask); 
    console.log(`added "${newTask}" to your task list.`);
} 

function viewTasks(){
    console.log("\n your tasks:");
    if (tasks.length === 0){
        console.log("no task yet.");
    }else{
        tasks.forEach((task, index) =>{
            console.log(`${index +1}. ${task}`);
        });
    }
}

function deleteTasks(){
    let index = parseInt(prompt("enter task number to delete: "));
    index = index -1;

    if (isNaN(index) || index <0 || index >= tasks.length){
        console.log ("invalid task id ")
    }else {
        let removed = tasks.splice(index, 1); // Fix task to tasks and correct splice index
        console.log(`Deleted: "${removed[0]}"`);
    }
}

function toDOApp(){
    console.log("welcome to your TO-DO List!");
    while(true){
        let choice = showMenu();

        switch (choice){
            case "1":
                addTasks();
                break;
            case "2":
                viewTasks();
                break;
            case "3":
                deleteTasks();
                break;
            case "4":
                console.log("ciao");
                return;
            default:
                console.log("invalid option, choose from 1-4.");
        }
    }
}

toDOApp();
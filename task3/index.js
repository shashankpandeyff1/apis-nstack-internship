const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];
 
const todos = [
  { id: 1, userId: 1, title: 'Learn JS', completed: true, priority: 'high' },
  { id: 2, userId: 1, title: 'Build Todo App', completed: true, priority: 'medium' },
  { id: 3, userId: 2, title: 'Read Docs', completed: false, priority: 'low' }
];

const taskStatus=()=>{
todos.filter((data)=>{
    if(data.completed==true){
        console.log(`${data.title}(${data.id}) Status:${data.completed}`)
    }
})
}
const userTodos=()=>{
    let tc;
   /* users.filter((data)=>{
        todos.filter((data2)=>{
            console.log(`data2:${data2.id}`)
        })
    })*/
   const data = users.filter(obj1 => {
  return !todos.some((obj2)=>{
   if(obj1.id === obj2.userId){
    let count=Object.keys(obj2.completed==true).length;

    console.log(`username:${obj1.name},completed task count:${count}`)
   }
  });
})
//console.log(`task count:${tc}`)
}
let addTodo=()=>{
    let newTodos=[
         { id: 4, userId: 1, title: 'gym', completed: true, priority: 'high' },
  { id: 5, userId: 1, title: 'play', completed: true, priority: 'medium' },
  { id: 6, userId: 2, title: 'read', completed: false, priority: 'low' }
    ]
    let updatedTodos=[...todos,...newTodos];
    console.log(updatedTodos)
}
taskStatus();
userTodos();
addTodo();
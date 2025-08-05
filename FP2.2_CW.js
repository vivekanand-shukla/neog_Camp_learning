

// filter
const tasks =[
{id:1,title:"Task  1",status:"completed"},
{id:2,title:"Task  2",status:"pending"},
{id:3,title:"Task  3",status:"completed"},
{id:4,title:"Task  4",status:"pending"},
{id:4,title:"Task  4",status:"not started"},
 
]
const filterPendingTasks =tasks.filter(task => task.status === "pending")
console.log(filterPendingTasks)
const filterNotCompletedTask = tasks.filter((task=> task.status !== 'completed'))
console.log(filterNotCompletedTask)
const books =[
 {id:1,title:"Book 1" ,year:2005 ,noOfpages:250},
  {id:2,title:"Book 2" ,year:2012 ,noOfpages:400},
  {id:3,title:"Book 3" ,year:2015 ,noOfpages:280},
  {id:4,title:"Book 4" ,year:2008 ,noOfpages:350},
]
const filterBooks =books.filter(book => ( book.year > 2010) && (book.noOfpages >300))
console.log(filterBooks)
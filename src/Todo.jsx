
// export default function ToDo({ task, isDone }) {
//   return <li>Task:- {task}</li>;
// };

// export default function ToDo({task, isDone}){
//   if(isDone === true){
//     return <li>Done: {task}</li>
//   }else{
//     <li>To be done: {task}</li>
//   }
// }

// conditional rendering: 3 ternary
// export default function ToDo({task, isDone, time= 0}){
// return isDone ? <li>Done: {task} time:{time} </li> : <li>Not Done: {task}</li>;
// }

// conditional rendering: 4 &&
// export default function ToDo({ task, time }) {
//   return (
//     <li>
//       Task: {task} | Time: {time || "No time given"}
//     </li>
//   );
// }

// conditional rendering: 5 ||
// export default function ToDo({ task, isDone }) {
//   let status;

//   if (isDone) {
//     status = "Done ";
//   } else {
//     status = "Pending ❌";
//   }

//   return (
//     <li>
//       {task} - {status}
//     </li>
//   );
// }


// conditional rendering: 6 Use variable  

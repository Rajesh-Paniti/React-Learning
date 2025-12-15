import { createRoot } from "react-dom/client";
import App from './section-two/App.jsx'
const root = createRoot(document.getElementById("root"));

// const App = () => {
//   const hours = new Date().getHours();
//   let timeOfDay = "";
//   if(hours >= 6 && hours < 12){
//     timeOfDay = "Morning";
//   }
//   else if(hours >= 12 && hours <= 17){
//     timeOfDay = "Afternoon";
//   }
//   else if(hours > 17 && hours <= 21){
//     timeOfDay = "Evening";
//   }
//   else{
//     timeOfDay = "Night";
//   }
//   return (
//     <h1>Good {timeOfDay} </h1>
//   )
// }

root.render(
  <App/>
)
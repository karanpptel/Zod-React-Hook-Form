import "./App.css";
// import ReactHookForm from "./components/2-with-react-hook-form";
import ReactHookFormWithZod from "./components/react-hook-form-zod";
//import SimpleForm from "./components/simple-form";
//import ReactHookForm from "./components/with-react-hook-form";

function App() {
  return (
    <div>
      <h1>React Hook Form Tutorial</h1>
      <ReactHookFormWithZod />
      {/* <SimpleForm /> */}
      {/* <ReactHookForm /> */}
    </div>
  );
}

export default App;
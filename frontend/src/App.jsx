import SystemCheck from "./pages/SystemCheck"
import {
  BrowserRouter as Router,
  Routes,
  Route,  
} from "react-router-dom";
import Test from "./pages/Test";
import TestSuccessfull from "./pages/TestSuccessfull";
import TestTerminated from "./pages/TestTerminate";
import Mobile from "./pages/Mobile";

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<SystemCheck/>}/>
        <Route path="/test" element={<Test/>}/>
        <Route path="/testsuccess" element={<TestSuccessfull/>}/>
        <Route path="/testterminate" element={<TestTerminated/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App

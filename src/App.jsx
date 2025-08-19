import { useState } from "react";
import axios from "axios";
import DisplayResult from "./Components/DisplayeResult.jsx";
import { UploadForm } from "./Components/UploadForm.jsx";

function App() {
  
  const [details, setDetails] = useState({
    "Name": "John Doe",
    "DOB": "01/01/1990",
    "Gender": "Female",
    "Aadhar No.": "1234 5678 0987",
    "Raw" : "Pure raw data, should not be displayed."
  });

  return (
      <div>
        <h1> Display all the aadhar results here </h1>
        <UploadForm onResult = {setDetails}/>
        <DisplayResult details = {details}/>
      </div>
  );
}

export default App;

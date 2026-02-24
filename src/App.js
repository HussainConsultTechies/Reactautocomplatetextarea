import "./styles.css";
import TextInput from "react-autocomplete-textarea";
import { useState } from "react";

export default function App() {
  const [val, setVal] = useState("");
  // const [arr, setArr] = useState([]);
  // const [value, setValue] = useState([]);

  //var options =["@smile","@vinny","abc()","sysdate()"];
  let options = {
    '"': ["aa", "ab", "abc", "abcd", "aa ssds", "aa jjj"],
    ".": ["az", "ar"],
    "": ["vazgen", "ashot", "gevo"],
    " ": ["vazgen", "ashot", "gevo"],
  };

  const onRequestOptions = (e) => {
    console.log(e);
  };

  return (
    <div className="container">
      <TextInput
        trigger={['"']}
        regex='^[^\"\\n]*$'
        requestOnlyIfNoOptions={true}
        onRequestOptions={(trigger) => {
          onRequestOptions(trigger);
        }}
        options={options}
        value={val}
        onChange={(e) => setVal(e)}
      />
    </div>
  );
}

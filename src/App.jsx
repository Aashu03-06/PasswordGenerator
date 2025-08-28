import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);
  return (
    // w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 space-y-6">
        <h1 className="text-white text-3xl font-bold text-center tracking-wide">
          Password generator
        </h1>

        {/* Output field  */}
        <div className="flex bg-white/20  shadow-inner rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="flex-1 bg-transparent text-white outline-none w-full p-3 placeholder-gray-300"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-600 text-white px-4 py-2 shrink-0 hover:bg-blue-900 font-medium"
          >
            copy
          </button>
        </div>
        {/* Length Slider */}
        <div className="space-y-2">
          <div>
            <input
              type="range"
              min={6}
              max={50}
              value={length}
              className="w-full accent-pink-500 cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label className="text-white font-medium">Length: {length}</label>
          </div>
          {/* CheckBoxes */}
          <div className="flex flex-wrap items-center text-white gap-4">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
              className=" accent-blue-500 cursor-pointer w-4 h-4"
            />
            <label htmlFor="numberInput" className="flex items-center gap-2">
              Numbers
            </label>
          </div>

          {/* Checkboxes */}
          <div className="flex items-center space-x-2 text-white">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
              className="accent-blue-500 w-4 h-4 cursor-pointer"
            />
            <label
              htmlFor="characterInput"
              className="flex items-center space-x-2"
            > Characters
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

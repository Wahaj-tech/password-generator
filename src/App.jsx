import {useState,useCallback,useEffect,useRef} from 'react'
//usesate to change ui dynamically 
//useCallback to memoize a function
//useEffect to run side Effects in function component means kuch bhi change hone pr kuch aur krna ho 
//useRef to create a reference to a DOM element or a value that persists across renders (we are using useref here to copy password to clipboard)


function App() {
  const [length, setLength] = useState(8)
  const[numberAllowed,setNumberAllowed]=useState(false)
  const [characterAllowed,setCharacterAllowed]=useState(false)
  const [password,setPassword]=useState("")
    //useRef hook-->
  const passwordRef=useRef(null)//abhi passwordref m koi refernece nhi h isiliye null diya h


  {/*here we use useCallback method that helps you “remember” a function so that React doesn’t recreate it every time your component re-renders. */}
  {/*const memoizedFunction = useCallback(() => {
  // your code
}, [dependency1, dependency2])
The first argument is the function you want to cache(remember).

The second argument ([dependencies]) tells React when to recreate that function.Dependencies k change hote hi function run hona chahiye means when we change length ,number allowed or char allowed*/}
const passwordGenerator=useCallback(()=>{
  let pass =""
  let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(numberAllowed){
    str+="123456789"
  }
  if(characterAllowed){
    str+="@#$%^&*!~`"
  }
  for(let i=1;i<=length;i++){//ye loop password ki length tk chalga
    let charPos=Math.floor(Math.random()*length+1)
    pass+=str.charAt(charPos);
    setPassword(pass);
  }
},[length,numberAllowed,characterAllowed,setPassword])//yaha pr hm sirf password bhi de skte h but memorization k concept h toh hm ek aisi dependencie dete h jaha pr values set ho rhi h that's why we gave setpassword

useEffect(()=>{//jab bhi length,numberAllowed,characterAllowed change hoga tab run passwordGenerator() again.
  passwordGenerator()
},[length,numberAllowed,characterAllowed,passwordGenerator])

const copyPasswordToClipboard=useCallback(()=>{
  //console.log(passwordRef.current);//it give the whole input text password wala tag 
  passwordRef.current.select();//select method select the text inside the input feild,UI acha dikhae k liye h
  window.navigator.clipboard.writeText(password)//it copies the selected text to clipboard
},[password])

  return (
    <>
        <div className='w-full  max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800 '>
      <h1 className="text-white text-center my-3 ">Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" 
        value={password}
        readOnly
        className='outline-none w-full py-1 px-3 bg-white'
        placeholder="PASSWORD"
        ref={passwordRef}
        />
        <button
        onClick={copyPasswordToClipboard}
        className="outline-none py-0.5 px-3 shrink-0 bg-blue-600 text-white font-bold">Copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input type="range"
            min={8}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e)=>setLength(e.target.value)}
            />
            <label>Length:{length}</label>
          </div>
          <div>
            <input type="checkbox" 
            defaultChecked={numberAllowed}
            onChange={()=>setNumberAllowed((prev)=>!prev)}//previous value joh bhi h usko reverse krdo
            //hm agr ywh krte ki bs setNumberAllowed(true) toh jb first time click krenge tooh sahi chalega but jb again untick krenge tb bhi true hi rhega coz onChange we get only true
            />
            <label className=" mr-4" >Numbers</label>
            <input type="checkbox" 
            defaultChecked={characterAllowed}
            onChange={()=>setCharacterAllowed((prev)=>!prev)}//previous value joh bhi h usko reverse krdo
            />
            <label >Character</label>
          </div>
        </div>
    </div>
    </>
  )   
}

export default App

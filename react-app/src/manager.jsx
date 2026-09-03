import { useRef, useState, useEffect } from 'react'
import passClose from '/passClose.png'
import {v4 as uuidv4} from 'uuid'

const Manager = () => {
  const imgRef = useRef()
  const passRef = useRef()

  const [form, setForm] = useState({
    siteURL: "",
    username: "",
    password: "",
  })
  const [passwordArray, setPasswordArray] = useState([])
  const getPasswords = async() => {
    let req = await fetch('http://localhost:3000')
    let passwords = await req.json()
    setPasswordArray(passwords)
    console.log(passwords);
    
  }
  useEffect(() => {
    getPasswords()
  
  }, [])
  
  const saveEntry = async() => {

    // update data
    if (form.id) {
      setPasswordArray([...passwordArray, {...form}])
      await fetch('http://localhost:3000', {method:'PUT', body: JSON.stringify({...form}), headers: {'Content-Type': 'application/json'}})
      setForm({siteURL: "", username: "", password: ""})
      return
    }
    //create data
    setPasswordArray([...passwordArray, {...form, id: uuidv4()}])
    await fetch('http://localhost:3000', {method: 'POST', body: JSON.stringify({...form}), headers: {'Content-Type': 'application/json'}})
    setForm({siteURL: "", username: "", password: ""})
  }
  const editEntry = (id) => {
    setForm({...passwordArray.filter(item=> item.id === id)[0]})
    setPasswordArray(passwordArray.filter(item=>item.id!==id))
  }
  
  const isVisible = () => {
    if (imgRef.current.src.includes('/passClose.png')) {
      imgRef.current.src = '/passOpen.png'
      passRef.current.type = "text"
    }
    else {
      imgRef.current.src = '/passClose.png'
      passRef.current.type = "password"
    }
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,

    })
  }


  return (
    <>
      <div className='flex justify-center items-center gap-5 my-5'>
        <input className='border-2 border-purple-700 rounded-4xl px-3 py-1' type="text" value={form.siteURL} onChange={handleChange} placeholder='URL' name="siteURL" id="" />
        <input className='border-2 border-purple-700 rounded-4xl px-3 py-1' type="text" value={form.username} onChange={handleChange} placeholder='Username' name="username" id="" />
        <div className=" flex justify-center items-center border-2 border-purple-700 rounded-4xl px-4 py-1 gap-1" ><input type="password" value={form.password} onChange={handleChange} ref={passRef} name="password" id="" placeholder="password" />
          <img onClick={isVisible} ref={imgRef} className='w-5 h-5' src={passClose} alt="" />
        </div>
        <button onClick={saveEntry} className='border-2 border-purple-700 rounded-4xl px-3 py-1  bg-purple-600 hover:bg-purple-700 transition'>Save</button>
      </div>
      <div className='min-body-h'>
        {passwordArray.length === 0 && <h1 className='text-3xl font-bold text-red-500 text-center'>No Passwords</h1>}

        {passwordArray !== 0 && <><h1 className='text-3xl font-bold text-red-500 text-center'>Your Passwords</h1><div className='border border-purple-300 rounded-md mb-5 mx-5'>
          <table className='table-fixed text-purple-300 w-full text-center divide-y-[0.5px] divide-pink-300'>
            <thead>
              <tr className='select-none'>
                <th className='py-2'>URL</th>
                <th className='py-2'>Username</th>
                <th className='py-2'>Password</th>
                <th className='py-2'>Operations</th>
              </tr>
            </thead>
            <tbody>
              {passwordArray.map((item, index) => {
                return <tr key={index} className='divide-x-[0.5px]'>
                  <td>{item.siteURL}</td>
                  <td>{item.username}</td>
                  <td>{item.password}</td>
                  <td><div className='flex justify-center items-center gap-5'>
                      <button onClick={()=>editEntry(item.id)} className='border-2 border-purple-700 rounded-4xl px-3 py-1  bg-blue-500 hover:bg-blue-600 transition'>Edit</button>
                      <button className='border-2 border-purple-700 rounded-4xl px-3 py-1  bg-red-500 hover:bg-red-600 transition'>Delete</button>
                    </div></td>
                </tr>
              })}
            </tbody>
          </table>
        </div></>}
      </div>
    </>
  )
}

export default Manager
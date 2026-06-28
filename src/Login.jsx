import React, { useActionState } from 'react'

function Login() {
  const handleLogin = (prevData, formData) => {
    let name = formData.get('name')
    let password = formData.get('password')
    let regex = /[A-Z0-9]+$/i;
    if (name.length > 5 || !name) {
      return { error: "Name can't be empty & should not greater then 5", name, password }
    } else if (!regex.test(password || password)) {
      return { error: "can't be empty this & Special charactor not allowed", name, password }
    } else {
      return { messege: 'Login done.', name,password }
    }
  }
  const [data, action, pending] = useActionState(handleLogin)
  return (
    <div>
      <h2>Login</h2>
      <h5 className='text-green-500'>
        {
          data?.messege && data.messege
        }
      </h5>
      <h5 className='text-red-500'>
        {
          data?.error && data.error
        }
      </h5>
      <form action={action}>
        <input defaultValue={data?.name} type="text" placeholder='Enter name' name='name' />
        <br /><br />
        <input defaultValue={data?.password} type="text" placeholder='Enter name' name='password' />
        <br /><br />
        <button type='button' disabled={data?.error} className='bg-blue-500 px-3 mx-2 text-white py-2 rounded-sm'>Login</button>
      </form>
    </div>
  )
}

export default Login



























// import React, { useState } from 'react'

// function Login() {
//   const [nameErr, setnameErr] = useState('');
//   const [pwd, setpwd] = useState();
//   const handleName = (name) => {
//     if (name.target.value.length > 5) {
//       setnameErr('Name should be short please.')
//     } else {
//       setnameErr('')
//     }
//   }
//   const handlePass = (pwd) => {
//     let regex = /^[A-Z0-9]+$/i;
//     if (regex.test(pwd.target.value)) {
//       setpwd('')
//     } else {
//       setpwd('Special charactor not allow')
//     }
//   }
//   return (
//     <div>
//       <h2>Login</h2>
//       <input type="text" placeholder='Enter name' onChange={handleName} />
//       <span className='text-red-500'>{
//         nameErr && nameErr
//       }</span>
//       <br /> <br />
//       <input type="text" placeholder='Enter password' onChange={handlePass} />
//       <span className='text-red-500'>{
//         pwd && pwd
//       }</span>
//       <br /> <br />
//       <button disable={nameErr || pwd} className=' cursor-pointer bg-indigo-500 px-3 rounded-lg text-white block py-2'>Login</button>
//     </div>
//   )
// }

// export default Login
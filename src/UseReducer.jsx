import React, { useReducer } from 'react'
const empData = {
    name: '',
    email: ''
}
const reducer = (data, action) => {
    return { ...data, [action.type]: action.val }
}
function UseReducer() {
    const [data, dispatch] = useReducer(reducer, empData)
    console.log(data)
    return (
        <div>
            <h2>user Reducer</h2>
            <input type="text" placeholder='Enter name' onChange={(e) => dispatch({ val: e.target.value, type: 'name' })} /> <br /> 
            <input type="text" placeholder='Enter email' onChange={(e) => dispatch({ val: e.target.value, type: 'email' })} /> <br />
            <input type="text" placeholder='Enter city' onChange={(e) => dispatch({ val: e.target.value, type: 'city' })} /> <br />
            <input type="text" placeholder='Enter address' onChange={(e) => dispatch({ val: e.target.value, type: 'address' })} /> <br />
            <ul>
                <li>Name : {data.name}</li>
                <li>email : {data.email}</li>
                <li>city : {data.city}</li>
                <li>address : {data.address}</li>
            </ul>
        </div>
    )
}

export default UseReducer
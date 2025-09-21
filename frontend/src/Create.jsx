// import axios from 'axios';
// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';

// function Create() {
    
//     const [name, setName] = useState('');
//     const [phone, setPhone] = useState('');
//     const [email, setEmail] = useState('');
//     const navigate = useNavigate('');
    
//     const handleSubmit = (event)=>{
//         event.preventDefault();
//         axios.get('http://localhost:8081/create', {name, phone, email})
//        .then(rew=>{
//         navigate('/');
//        })
//        .catch(err=>console.log(err));
//     }


//   return (
//     <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
//     <div className='w-50 bg-white rounded p-3'>

//     <form onSubmit={handleSubmit}>
//         <h2>Add User</h2>
//         <div className='mb-2'>
//           <label htmlFor="">Name</label>
//           <input type="text" placeholder='Enter Name'  className='form-control' onChange={e=>setName(e.target.value)}/>
//         </div>

//          <div className='mb-2'>
//           <label htmlFor="">Phone</label>
//           <input type="number" placeholder='Enter Phone'  className='form-control' onChange={e=>setPhone(e.target.value)}/>
//         </div>

//          <div className='mb-2'>
//           <label htmlFor="">Email</label>
//           <input type="email" placeholder='Enter Email'  className='form-control' onChange={e=>setEmail(e.target.value)}/>
//         </div>
//         <button type='submit' className='btn btn-success'>Submit</button>
//     </form>

//     </div>
     
//     </div>
//   )
// }

// export default Create


import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Create() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !phone || !email) {
      alert("All fields are required");
      return;
    }

    axios
      .post('http://localhost:8081/create', { name, phone, email })
      .then(() => navigate('/'))
      .catch((err) => console.log(err));
  };

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-3'>
        <form onSubmit={handleSubmit}>
          <h2>Add User</h2>

          <div className='mb-2'>
            <label>Name</label>
            <input
              type="text"
              placeholder='Enter Name'
              className='form-control'
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className='mb-2'>
            <label>Phone</label>
            <input
              type="number"
              placeholder='Enter Phone'
              className='form-control'
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
          </div>

          <div className='mb-2'>
            <label>Email</label>
            <input
              type="email"
              placeholder='Enter Email'
              className='form-control'
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <button type='submit' className='btn btn-success'>Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Create;

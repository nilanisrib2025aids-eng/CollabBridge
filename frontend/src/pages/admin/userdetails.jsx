import { useEffect } from "react";
import API from "../../components/api";
import { useState } from "react";

function Details() {
      const [studentdata, setStuddata] = useState([]);
      
      useEffect( () => {

        const getdata = async()=>{
            try {
                const token = localStorage.getItem("token")
          const response = await API.get("/api/students/getusers",{
            headers:{
              Authorization: `Bearer ${token}`  
            }
          });
          if (response.data.success === true) {
            setStuddata(response.data.data);
          } else {
            console.log(response.data.message);
          }
        } catch (error) {
          console.error(error.response.data);
        }
        }
        getdata()
      }, []);
    
      return (
        <div>
          <h1>User details Page</h1>
          <table>
            <thead>
              <th>S.no</th>
              <th>user id</th>
              <th>name</th>
              <th>email</th>
              <th>college</th>
              <th>preferredArea</th>
              <th>department</th>
            </thead>
            <tbody>
              {studentdata.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>{user._id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.college}</td>
                  <td>{user.preferredArea}</td>
                  <td>{user.department}</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
}

export default Details;
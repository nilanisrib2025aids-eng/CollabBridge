import API from "../components/api";

function HoeItWorks() {
    const checkendpoint=async()=>{
        const response=await API.get("/api/get")
        console.log(response.data)
    }
    return ( 
        <>
          <div>How It Works</div>
          <button onClick={checkendpoint}>Click Me</button>
        </>
     );
}

export default HoeItWorks;
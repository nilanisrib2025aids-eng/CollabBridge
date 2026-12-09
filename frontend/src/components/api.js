import axios from "axios"
const API= axios.create({
    baseURL:"https://collab-bridge-f43j.vercel.app/"
})
export default API;
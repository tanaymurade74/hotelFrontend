
import useFetch from "./useFetch"
import { useState } from "react"
const Hotels = () => {
    const [successMessage, setSuccessMessage] = useState("")
    const {data, loading, error} = useFetch(`${process.env.REACT_APP_API_URL}/hotels`)
    console.log(data)

    const handleDelete = async (hotelId) =>{
        try{
            const response = await fetch(`${process.env.REACT_APP_API_URL}/hotels/${hotelId}` , 
                {
                    method : "DELETE"
                }
            )

            if(!response.ok){
                throw "Failed to delete hotel"
            }

            const data = await response.json();
            if(data){
                setSuccessMessage("Hotel Deleted")
                window.location.reload();
            }
        }catch(error){
            throw error;
        }

    }

    return <div>
        {loading && <p>loading...</p>}
        {error && <p>An error occurred while fetching the data</p>}
        <h1>All Hotels</h1>
        <ul>
            {data?.map(hotel => (
                <li>{hotel.name} &nbsp; &nbsp;
                <button type = "button" onClick = {() => handleDelete(hotel._id)}>Delete</button>
                <br/><br/>
                </li>
            ))}
        </ul>
        <p>{successMessage}</p>
    </div>
}

export default Hotels
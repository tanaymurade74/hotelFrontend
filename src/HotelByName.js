
import useFetch from "./useFetch";

const HotelByName = ({name}) => {
    const {data, loading, error} = useFetch(`${process.env.REACT_APP_API_URL}/hotels/${name}`)

    console.log(data);

    return <div>
        {loading && <p>Loading...</p>}
        {error && <p>An error occurred while fetching data</p>}
        <h1>{name}</h1>
        {data?<p>
        <strong>Location</strong>: {data.location}<br/><br/>
               <strong>Rating</strong>: {data.rating}<br/><br/>
               <strong>Price Range</strong>: {data.priceRange}
               </p>:""
        }

    </div>
}

export default HotelByName
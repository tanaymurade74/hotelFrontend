import {useState} from "react"

const HotelForm = () => {
    
    const [name, setName] = useState("");
const [category, setCategory] = useState("Budget");
const [location, setLocation] = useState("");
const [rating, setRating] = useState();
const [reviews, setReviews] = useState("");
const [website, setWebsite] = useState("");
const [phoneNumber, setPhoneNumber] = useState("");
const [checkInTime, setCheckInTime] = useState("");
const [checkOutTime, setCheckOutTime] = useState("");
const [amenities, setAmenities] = useState("");
const [priceRange, setPriceRange] = useState("$$ (11-30)");
const [reservationsNeeded, setReservationsNeeded] = useState(false);
const [isParkingAvailable, setIsParkingAvailable] = useState(false);
const [isSpaAvailable, setIsSpaAvailable] = useState(false);
const [isWifiAvailable, setIsWifiAvailable] = useState(false);
const [isRestaurantAvailable, setIsRestaurantAvailable] = useState(false);
const [isPoolAvailable, setIsPoolAvailable] = useState(false);
const [photos, setPhotos] = useState("");
 
const handleSubmit = async (event) => {
      event.preventDefault();

     const payload = {
        name,
    category: category.split(",").map(item => item.trim()).filter(Boolean),
    location,
    rating,
    reviews: reviews.split(",").map(item => item.trim()).filter(Boolean),
    website,
    phoneNumber,
    checkInTime,
    checkOutTime,
    amenities: amenities.split(",").map(item => item.trim()).filter(Boolean),
    priceRange,
    reservationsNeeded,
    isParkingAvailable,
    isSpaAvailable,
    isWifiAvailable,
    isRestaurantAvailable,
    isPoolAvailable,
    photos: photos.split(",").map(item => item.trim()).filter(Boolean)
     }

     console.log(payload)

     try{
        const response = await fetch(`${process.env.REACT_APP_API_URL}/hotels`,
             {
                method: "POST",
                headers: {
                        "Content-Type" : "application/json"
                    },
                    body: JSON.stringify(payload)

            }
            
        )
        console.log(response);
        if(!response.ok){
            throw "Failed to add hotel"
        }

        const data = await response.json();

        console.log(data)
     }catch(error){
        throw error;
     }

}
    
    return <div>
        <form onSubmit = {handleSubmit}>
            <label>Name: </label><br/>
            <input type = "text" required name = "name" 
             onChange = {event => setName(event.target.value)}/>
            <br/><br/>
            <label>Category: </label><br/>
            <select onChange = {event=> setCategory(prev =>  event.target.value)} name = "category">
                <option value = "Budget" checked>Budget</option>
                <option value ="Mid-Range">Mid-Range</option>
                <option value = "Luxury">Luxury</option>
                <option value = "Boutique">Boutique</option>
                <option value = "Resort">Resort</option>
                <option value = "Other" >Other</option>

            </select>
            <br/><br/>
            <label>Location: </label><br/>
            <input type = "text" required name = "location" 
             onChange = {event => setLocation(event.target.value)}/>
            <br/><br/>
            <label>Rating: </label><br/>
            <input type = "number" name = "rating" min = "0" max = "5" onChange = {event=> setRating(parseInt(event.target.value))} />
            <br/><br/>
            <label>Reviews: </label><br/>
            <input type="text" name = "reviews"  onChange = {event=> setReviews(prev => event.target.value)}/>
            <br/><br/>
            <label>Website:</label><br/>
            <input type="text" name = "website"  onChange = {event=>setWebsite(event.target.value)} />
            <br/><br/>
            <label>PhoneNumber:</label><br/>
            <input type = "text" required name = "phoneNumber"  onChange = {event => setPhoneNumber(event.target.value)} />
            <br/><br/>
            <label>CheckInTime:</label><br/>
            <input type = "text" required name = "checkInTime"  onChange = {event => setCheckInTime(event.target.value)} />
            <br/><br/>
            <label>CheckOutTime:</label><br/>
            <input type = "text" required name = "checkOutTime"  onChange = {event => setCheckOutTime(event.target.value)} />
            <br/><br/>
            <label>Amenities:</label><br/>
            <input type = "text" name = "amenities"  onChange = {event => setAmenities(prev => event.target.value)} />
            <br/><br/>
            <label>PriceRange: </label><br/>
            <select name = "priceRange" onChange = {event => setPriceRange(event.target.value)}>
                <option value = "$$ (11-30)" checked>$$ (11-30)</option>
                <option value = "$$ (31-60)">$$$ (31-60)</option>
                <option value = "$$$$ (61+)">$$$$ (61+)</option>
                <option value = "Other">Other</option>
            </select>
            <br/><br/>
            <label>ReservationsNeeded:</label>
            <input type = "checkbox" name = "reservationsNeeded" onChange = {event => setReservationsNeeded(reservationsNeeded===false? true: false)} />
            <br/><br/>
            <label>isParkingAvailable:</label>
            <input type = "checkbox" name = "isParkingAvailable" onChange = {event => setIsParkingAvailable(isParkingAvailable===false? true: false)} />
            <br/><br/>
            <label>isSpaAvailable:</label>
            <input type = "checkbox" name = "isSpaAvailable" onChange = {event => setIsSpaAvailable(isSpaAvailable===false? true: false)} />
            <br/><br/>
            <label>isWifiAvailable:</label>
            <input type = "checkbox" name = "isWifiAvailable" onChange = {event => setIsWifiAvailable(isWifiAvailable===false? true: false)} />
            <br/><br/>
            <label>isRestaurantAvailable:</label>
            <input type = "checkbox" name = "isRestaurantAvailable" onChange = {event => setIsRestaurantAvailable(isRestaurantAvailable===false? true: false)} />
            <br/><br/>
            <label>isPoolAvailable:</label>
            <input type = "checkbox" name = "isPoolAvailable" onChange = {event => setIsPoolAvailable(isPoolAvailable===false? true: false)} />
            <br/><br/>
            <label>Photos:</label><br/>
            <input type = "text" name = "photos" onChange = {event => setPhotos(prev =>  event.target.value)} />

            <br/><br/>
            <button type = "submit">Submit</button>
            
        </form>
    </div>
}

export default HotelForm;
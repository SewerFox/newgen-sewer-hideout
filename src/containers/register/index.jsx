import { Link } from "react-router-dom";
import { BackgroundContainer } from "../../components";

export function Register() {
    async function handleSubmit(event) {
        const baseURL = "http://217.65.144.14:3000/register"

        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const json = Object.fromEntries(formData.entries());

        // Validations
        if (json.username === "") {
            alert("Username is empty. Type something and try again!")
            return
        } else if (json.email === "") {
            alert("E-Mail is empty. Type something and try again!")
            return
        } else if (json.country === "") {
            alert("Country is empty. Type something and try again!")
            return
        } else {
            await fetch(baseURL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify
                ({
                    username: json.username,
                    email: json.email,
                    country: json.country,
                    pfp: json.pfp || null
                })
            });
        }
    }

    const register = [
        { label: "Your username: ", type: "text", name: "username" },
        { label: "Your e-mail: ", type: "email", name: "email" },
        { label: "Your country: ", type: "text", name: "country" },
    ]

    return (
        <BackgroundContainer>
            <Link to="/events" className="text-white hover:text-gray-400 text-left text-lg mb-2.5">
                ⬅️ Turn back
            </Link>
            <form onSubmit={handleSubmit}>
                <h1 className="text-xl text-lime-400 font-bold mt-1.5 mb-1.5">Register for STK Racing League</h1>
                <div className="m-auto md:grid md:grid-cols-3 gap-1.5">
                    {register.map((register, index) => (
                        <div key={index} className="mb-1.5 w-fit">
                            <>
                                <label>{register.label}</label>
                                <input name={register.name} type={register.type} className="w-48 border border-green-500 rounded-md p-1">
                                </input>
                            </>
                        </div>
                    ))}
                </div>
                <div className="mb-1.5 flex flex-col">
                    <label>Your pfp [optional] (tell which picture to use in the events videos thumbnails, <br /> either your fav kart's icon or your YT channel's pfp): </label>
                    <input name="pfp" type="text" className="w-64 border border-green-500 rounded-md p-1"></input>
                </div>
                <button type="submit" className="w-fit border border-green-500 rounded-md p-1 cursor-pointer">Submit!</button>
            </form>
        </BackgroundContainer >
    )
}
import { Link } from "react-router-dom";
import { BackgroundContainer, TextBox } from "../../components";

export function Register() {
    async function handleSubmit(event) {
        const baseURL = "https://api.sewergusta.online/register"

        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const json = Object.fromEntries(formData.entries());

        // Validations
        if (json.username === "") {
            alert("Username is empty. Type something and try again!")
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
                    country: json.country,
                    pfp: json.pfp || null
                })
            });
        }
    }

    const register = [
        { label: "Your username: ", type: "text", name: "username" },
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
                <p className="font-bold border-2 border-lime-500 rounded-xl p-1 mb-1.5">Before you register, ensure that you can race in the defined saturdays (at 16:00 UTC), and if you can't, you can talk with me in <a href="https://discord.gg/9A5XvTZs8" className='text-green-300 hover:text-green-400'>my Discord channel</a> or <a href="https://matrix.to/#/#supertuxkart_b-side_space:matrix.org" className='text-green-300 hover:text-green-400'>my Matrix channnel</a></p>
                <button type="submit" className="w-fit border border-green-500 rounded-md p-1 cursor-pointer">Submit!</button>
            </form>
        </BackgroundContainer >
    )
}
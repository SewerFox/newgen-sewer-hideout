import { BackgroundContainer } from "../../components";

export function Register() {
    const register = [
        { label: "Your username: ", type: "text", name: "username" },
        { label: "Your e-mail: ", type: "email", name: "email" },
        { label: "Your country: ", type: "text", name: "country" },
    ]

    return (
        <BackgroundContainer>
            <a className="text-white hover:text-gray-400 text-left text-lg mb-2.5" target="_blank">
                ⬅️ Turn back
            </a>
            <form>
                <h1 className="text-xl text-lime-400 font-bold mt-1.5 mb-0.5">Register for STK Racing League</h1>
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
                    <label>Your pfp (tell which picture to use in the events videos thumbnails, <br /> either your fav kart's icon or your YT channel's pfp): </label>
                    <input name="pfp" type="text" className="w-64 border border-green-500 rounded-md p-1"></input>
                </div>
                <button type="submit" className="w-fit border border-green-500 rounded-md p-1 cursor-pointer">Submit!</button>
            </form>
        </BackgroundContainer >
    )
}
import { HeaderWithImage, Details, RankingTable } from '../../../components'
import Race1stLogo from "../../../assets/events/league/1ed/racing-logo.png"
import FinalsJSON from "../../../assets/events/league/1ed/results/finals-round.json"
import VideoLinks from "../../../assets/events/video-links.json"
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export function RacingLeague1st() {
    const [players, setPlayers] = useState([])
    const [refresh, setRefresh] = useState(false)
    const baseURL = "https://api.sewergusta.online/register"

    useEffect(() => {
        const handleGET = async () => {
            try {
                const res = await fetch(baseURL)
                if (!res.ok) throw new Error(`HTTP ${res.status}`)

                const playersList = await res.json()
                setPlayers(Array.isArray(playersList.data) ? playersList.data : [])
            } catch (err) {
                console.error("Error: ", err)
            }
        }

        handleGET()
        if (refresh) setRefresh(false)
    }, [refresh])

    return (
        <>
            <HeaderWithImage src={Race1stLogo} border={true}>
                <h1 className='text-yellow-400 text-2xl'>Welcome to the 1st Edition of STK Racing League!</h1>
                <p> This tournament will be played between <b>February and April (or even more) of 2027</b>.<br /> It will be organized by Gusta, with some support by FabianF (I hope). <br /> The races will happen in the server <i>STK Konqi Official Racing League Server</i>. <br /> You need to register to participate in this event until Feb. 7th of 2027. <br /> Enter <Link className='text-yellow-300 hover:text-yellow-400' to="/register">here</Link> to register <br /> Also, please make sure to read the rules below.</p>
            </HeaderWithImage>
            <div className='mb-1 mt-1 border-b-2 border-b-green-600 pb-1'>
                <Details title="Registered Players">
                    <p className="mb-1">The list is updated <b>automatically</b> (blame my vibe-coded API for it lol)</p>
                    <ol className="list-decimal list-inside space-y-2 mb-1.5">
                        {
                            players.map(player => {
                                return (
                                    <li><b>{player.username}</b>, from {player.country}</li>
                                )
                            })
                        }
                    </ol>
                    <button
                        className="cursor-pointer text-sm bg-lime-700 border border-lime-400 p-1 rounded-md
                    hover:bg-lime-500 active:bg-lime-400"
                        onClick={() => setRefresh(false)}>Refresh</button>
                </Details>
            </div>
            <div className='mt-2.5 mb-2.5'>
                <Details title="0 - League Overview ">
                    <div className='mb-5'>
                        <h2 className='font-bold text-xl mt-2.5 text-center'>Groups round</h2>
                        <div className='grid md:grid-cols-6 text-center'>
                            <div className='w-fit m-auto md:w-full'>
                                <RankingTable
                                    csvUrl={"https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/league/1ed/results/groupA.csv"}
                                >
                                    <p>#</p>
                                    <p>Player</p>
                                    <p>Points</p>
                                </RankingTable>
                                <section className='w-11/12 md:w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md p-0.5 text-sm'>
                                    <a href={VideoLinks.raceleague1st.groupA} className='text-green-300 hover:text-green-400'><b>GROUP A</b> - 00/00/2027</a>
                                </section>
                            </div>


                            <div className='w-fit m-auto md:w-full'>
                                <RankingTable
                                    csvUrl={"https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/league/1ed/results/groupB.csv"}
                                >
                                    <p>#</p>
                                    <p>Player</p>
                                    <p>Points</p>
                                </RankingTable>
                                <section className='w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md p-0.5 text-sm'>
                                    <a href={VideoLinks.raceleague1st.groupB} className='text-green-300 hover:text-green-400'><b>GROUP B</b> - 00/00/2027</a>
                                </section>
                            </div>


                            <div className='w-fit m-auto md:w-full'>
                                <RankingTable
                                    csvUrl={"https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/league/1ed/results/groupC.csv"}
                                >
                                    <p>#</p>
                                    <p>Player</p>
                                    <p>Points</p>
                                </RankingTable>
                                <section className='w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md p-0.5 text-sm'>
                                    <a href={VideoLinks.raceleague1st.groupC} className='text-green-300 hover:text-green-400'><b>GROUP C</b> - 00/00/2027</a>
                                </section>
                            </div>


                            <div className='w-fit m-auto md:w-full'>
                                <RankingTable
                                    csvUrl={"https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/league/1ed/results/groupD.csv"}
                                >
                                    <p>#</p>
                                    <p>Player</p>
                                    <p>Points</p>
                                </RankingTable>
                                <section className='w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md p-0.5 text-sm'>
                                    <a href={VideoLinks.raceleague1st.groupD} className='text-green-300 hover:text-green-400'><b>GROUP D</b> - 00/00/2027</a>
                                </section>
                            </div>


                            <div className='w-fit m-auto md:w-full'>
                                <RankingTable
                                    csvUrl={"https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/league/1ed/results/groupE.csv"}
                                >
                                    <p>#</p>
                                    <p>Player</p>
                                    <p>Points</p>
                                </RankingTable>
                                <section className='w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md p-0.5 text-sm'>
                                    <a href={VideoLinks.raceleague1st.groupE} className='text-green-300 hover:text-green-400'><b>GROUP E</b> - 00/00/2027</a>
                                </section>
                            </div>


                            <div className='w-fit m-auto md:w-full'>
                                <RankingTable
                                    csvUrl={"https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/league/1ed/results/groupF.csv"}
                                >
                                    <p>#</p>
                                    <p>Player</p>
                                    <p>Points</p>
                                </RankingTable>
                                <section className='w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md p-0.5 text-sm'>
                                    <a href={VideoLinks.raceleague1st.groupF} className='text-green-300 hover:text-green-400'><b>GROUP F</b> - 00/00/2027</a>
                                </section>
                            </div>
                        </div>
                    </div>

                    <div className='mb-5'>
                        <h2 className='font-bold text-xl mb-2.5 text-center'>Finals round</h2>
                        <div className='flex flex-col md:flex-row gap-4'>
                            <div className='md:w-fit border-2 border-gray-300 rounded-md p-2.5 flex flex-col items-center justify-center'>
                                <a href={VideoLinks.raceleague1st.wildCards} className='text-green-300 hover:text-green-400 font-bold text-center'>Wild Cards Showdown - 00/00/2027</a>
                                <RankingTable
                                    csvUrl={"https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/league/1ed/results/wild-cards.csv"}
                                >
                                    <p>#</p>
                                    <p>Player</p>
                                    <p>Points</p>
                                </RankingTable>
                            </div>

                            <div className='md:w-fit overflow-x-auto border-2 border-green-600 rounded-md p-2.5 flex gap-12 items-center text-center'>
                                {/* Quarterfinals */}
                                <section className="flex flex-col gap-3">
                                    <a href={VideoLinks.raceleague1st.quarter1} className='text-green-300 hover:text-green-400 font-bold text-center text-sm'>Quarterfinals(1) <br /> 00/00/2027</a>

                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.quarterfinals.number1 === FinalsJSON.semifinals.semi18)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            1 - {FinalsJSON.quarterfinals.number1}
                                        </div>
                                        <div className={`${(FinalsJSON.quarterfinals.number8 === FinalsJSON.semifinals.semi18)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            8 - {FinalsJSON.quarterfinals.number8}
                                        </div>
                                    </div>
                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.quarterfinals.number4 === FinalsJSON.semifinals.semi45)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            4 - {FinalsJSON.quarterfinals.number4}
                                        </div>
                                        <div className={`${(FinalsJSON.quarterfinals.number5 === FinalsJSON.semifinals.semi45)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            5 - {FinalsJSON.quarterfinals.number5}
                                        </div>
                                    </div>

                                    <a href={VideoLinks.raceleague1st.quarter2} className='text-green-300 hover:text-green-400 font-bold text-center text-sm'>Quarterfinals(2) <br /> 00/00/2027</a>

                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.quarterfinals.number3 === FinalsJSON.semifinals.semi36)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            3 - {FinalsJSON.quarterfinals.number3}
                                        </div>
                                        <div className={`${(FinalsJSON.quarterfinals.number6 === FinalsJSON.semifinals.semi36)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            6 - {FinalsJSON.quarterfinals.number6}
                                        </div>
                                    </div>
                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.quarterfinals.number2 === FinalsJSON.semifinals.semi27)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            2 - {FinalsJSON.quarterfinals.number2}
                                        </div>
                                        <div className={`${(FinalsJSON.quarterfinals.number7 === FinalsJSON.semifinals.semi27)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            7 - {FinalsJSON.quarterfinals.number7}
                                        </div>
                                    </div>
                                </section>

                                {/* Semifinals */}
                                <section className="flex flex-col gap-3">
                                    <a href={VideoLinks.raceleague1st.semis} className='text-green-300 hover:text-green-400 font-bold text-center'>Semifinals 00/00/2027</a>

                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.semifinals.semi18 === FinalsJSON.finals.finalist1)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            {FinalsJSON.semifinals.semi18}
                                        </div>
                                        <div className={`${(FinalsJSON.semifinals.semi45 === FinalsJSON.finals.finalist1)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            {FinalsJSON.semifinals.semi45}
                                        </div>
                                    </div>
                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.semifinals.semi36 === FinalsJSON.finals.finalist2)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            {FinalsJSON.semifinals.semi36}
                                        </div>
                                        <div className={`${(FinalsJSON.semifinals.semi27 === FinalsJSON.finals.finalist2)
                                            ? "font-black text-green-300"
                                            : "line-through text-red-300"}`}
                                        >
                                            {FinalsJSON.semifinals.semi27}
                                        </div>
                                    </div>
                                </section>

                                {/* Grand Final */}
                                <section className="flex flex-col gap-3">
                                    <a href={VideoLinks.raceleague1st.final} className='text-green-300 hover:text-green-400 font-black text-center'>Grand Final 00/00/2027</a>

                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.finals.finalist1 === FinalsJSON.podium.champion)
                                            ? "rank-1st"
                                            : "rank-2nd"}`}
                                        >{FinalsJSON.finals.finalist1}</div>
                                        <div className={`${(FinalsJSON.finals.finalist2 === FinalsJSON.podium.champion)
                                            ? "rank-1st"
                                            : "rank-2nd"}`}
                                        >{FinalsJSON.finals.finalist2}</div>
                                    </div>
                                </section>

                                {/* 3rd place contest */}
                                <section className="flex flex-col gap-3">
                                    <a href={VideoLinks.raceleague1st.third} className='text-green-300 hover:text-green-400 font-black text-center'>3rd place <br />contest  00/00/2027</a>

                                    <div className='w-full border-2 border-green-600 rounded-md p-0.5'>
                                        <div className={`${(FinalsJSON.finals.thirdcontest1 === FinalsJSON.podium.third)
                                            ? "rank-3rd"
                                            : "text-green-100"}`}
                                        >{FinalsJSON.finals.thirdcontest1}</div>
                                        <div className={`${(FinalsJSON.finals.thirdcontest2 === FinalsJSON.podium.third)
                                            ? "rank-3rd"
                                            : "text-green-100"}`}
                                        >{FinalsJSON.finals.thirdcontest2}</div>
                                    </div>
                                </section>
                            </div>

                            <div className='w-full border-2 rank-1st rounded-md p-2.5 flex flex-col items-center justify-center text-center'>
                                <div className='m-2'>
                                    <h3 className="text-2xl">Champion</h3>
                                    <p className="text-white text-xl">{FinalsJSON.podium.champion}</p>
                                </div>

                                <div className='m-2'>
                                    <h3 className="rank-2nd text-2xl">Runner-up</h3>
                                    <p className="text-white text-xl">{FinalsJSON.podium.runnerup}</p>
                                </div>

                                <div className='m-2'>
                                    <h3 className="rank-3rd text-2xl">Third</h3>
                                    <p className="text-white text-xl">{FinalsJSON.podium.third}</p>
                                </div>

                                <div className='m-2'>
                                    <h3 className="text-green-100 text-2xl">Fourth</h3>
                                    <p className="text-white text-xl">{FinalsJSON.podium.fourth}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Details>

                <Details title="1 - Rules">
                    <h3 className='font-bold'>1.1 Schedule</h3>
                    <ul>
                        <li className='text-yellow-200'>The registration will be opened until the last minute of February, 7th of 2027 (probably with some stretch, depending of the organizers lazy lol)</li>
                        <li className='text-yellow-200'>Each round will start at 16:30 UTC (converted times to your region in: <a className='text-yellow-400 hover:text-yellow-500' href="https://www.timeanddate.com/worldclock/fixedtime.html?msg=STK+Marathon%27s+race+start+time&iso=20261010T16&p1=1440" target="_blank">Time zone converter</a>).</li>
                        <li className='text-yellow-200'> The round will start at most 10 minutes after the scheduled time (to wait for the registered players), but if someone forgets to appear there in this time, he’ll be disqualified/WOd, so stay alert with the date/time.</li>
                        <li className='text-yellow-200 font-black'> If you are unable to participate in some round, talk with some organizer in <a href="https://discord.gg/9A5XvTZs8" className='text-yellow-300 hover:text-yellow-400'>our Discord channel</a> or <a href="https://matrix.to/#/#supertuxkart_b-side_space:matrix.org" className='text-yellow-300 hover:text-yellow-400'>Matrix channnel</a></li>
                    </ul>

                    <h3 className='font-bold'>1.2 Championship format</h3>
                    <ul>
                        <li className='text-yellow-200'><i> The league format will be entirely structured when the registration is over.</i>
                        </li>
                        <li className='text-yellow-200'>Each round (either a group match, an extra GP (like “Last chance GP” or “Loser bracket GP” or the knockout duels) will be a Grand Prix with the number of players of each group (+ one, if the players number be an even number).</li>
                        <li className='text-yellow-200'> <b>IN THE GROUP MATCHES:</b> <br />
                            - The winners of each group will be qualified to the knockout round <br />
                            - The seconds will participate in a wild card match (explained below)
                        </li>
                        <li className='text-yellow-200'> <b>IN THE WILD CARDS MATCH</b> <br />
                            - It will be determined (it’ll change depending of the groups/players number)
                        </li>
                        <li className='text-yellow-200'> <b>IN THE KNOCKOUT ROUND</b> <br />
                            - As it will be a bunch of *duels*, the winner will pass to the next round (duh).</li>
                    </ul>

                    <h3 className='font-bold'>1.3 Substitutes</h3>
                    <ul>
                        <li className='text-yellow-200'> If someone doesn't appear in the lobby for the round, someone with the same ability that isn't registered, but is there (in the lobby) will replace the absent player.</li>
                        <li className='text-yellow-200'> If no one else is there, the organizers will invite someone and/or send a message on STK Discord channel to find some disponible player.</li>
                    </ul>

                    <h3 className='font-bold'>1.4 Prohibited behaviour list</h3>
                    <ul>
                        <li className='text-yellow-200'> Don't drive in the reverse direction of the players (or do anything that will disturb, like stopping in the middle of the track without any reason). If you try to do this, well… the server (that was modded by Heuchi1/kimden) will just kick you :)</li>
                        <li className='text-yellow-200'> Don't offend anyone with extremely heavy words (racism or another type of prejudice, many swear words directed at some players, the organizers or anyone else, or any big scuffle). If you dare to do this, you can be banned for the rest of the tournament or, in worse cases, of all future events.</li>
                    </ul>
                    <p className='text-yellow-300'><i>Depending on your behaviour, organizers may report you to STK admins, and the consequences can be even bigger for you.</i></p>
                </Details>

                <Details title="2 - Suggestions">
                    <p>If you want to give us suggestions for this event (and futures events also), send an email here: <a className='text-yellow-400 hover:text-yellow-500' href='mailto:sewerfox456@proton.me' target="_blank">sewerfox456@proton.me</a></p>
                </Details>
            </div>
        </>
    )
}
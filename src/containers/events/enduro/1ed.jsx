import { HeaderWithImage, Details, EnduroTable } from '../../../components'
import Enduro1stLogo from "../../../assets/events/enduro/1ed/enduro-logo.png"
import VideoLinks from "../../../assets/events/video-links.json"

export function Enduro1st() {

    const csvArray = [
        "https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/enduro/1ed/results/enduro-12.csv",
        "https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/enduro/1ed/results/enduro-34.csv",
        "https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/enduro/1ed/results/enduro-56.csv",
        "https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/enduro/1ed/results/enduro-78.csv",
        "https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/enduro/1ed/results/enduro-910.csv",
        "https://raw.githubusercontent.com/SewerFox/newgen-sewer-hideout/refs/heads/main/src/assets/events/enduro/1ed/results/enduro-11_12.csv"
    ]

    return (
        <>
            <HeaderWithImage src={Enduro1stLogo} border={true}>
                <h1 className='text-green-400 text-2xl'>Welcome to the 1st Edition of STK Enduro tournament!</h1>
                <p> This tournament was played between <b>October and November of 2026</b>, and started October 3 and ended November 14.<br /> Was organized by Gusta, with some support by FabianF. <br /> The races happened in the server <i>Konqi's Endurance Resort</i>. <br /> You didn't need to register to participate in this event. <br /> Just enter in the dedicated server on the scheduled days (see calendar below) and have fun :) <br /> Also, please make sure to read the rules below.</p>
                <h1 className='text-green-400'>Congratulations to 1st Edition of STK Enduro tournament champion <span className="text-lime-400 font-bold">FabianF</span>, with 61 points!</h1>
            </HeaderWithImage>
            <div className='mt-2.5 mb-2.5'>
                <Details title="0 - Ranking table">
                    <EnduroTable
                        csvArray={csvArray} cols={16} allowDropping={0}
                        scoringSystem={[0, 10, 8, 6, 5, 4, 3, 2, 1]}
                    >
                        <p>#</p>
                        <p>Player</p>
                        <p>Points</p>
                        <p>Added points</p>
                        <p>STK Enterprise</p>
                        <p>Cornfield Crossing</p>
                        <p>Lost Chasm</p>
                        <p>Immin. Cold Effects</p>
                        <p>Nothern Resort</p>
                        <p>Supertux Raceway</p>
                        <p>Hacienda</p>
                        <p>Shifting Sands</p>
                        <p>Tux Tollway</p>
                        <p className="text-gray-400 font-extrabold">Green Valley (cancelled)</p>
                        <p>Antediluvian Abyss</p>
                        <p>Subsea</p>
                    </EnduroTable>
                    <div className='w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md p-2'>
                        <h4 className='font-bold text-lg'>Notes:</h4>
                        <p> - Was added 3 points for ElTuneado009 (in the Hacienda race), as he was leading when game crashed in lap 6</p>
                        <p> - Tux Tollway race has 16 laps instead of 20 for balance the race time</p>
                        <p> - Green Valley race was cancelled due to lags caused by track versions mismatch between several players and server</p>
                        <p> - Subsea race has 20 laps instead of 12 because the admin put the wrong number of laps</p>
                        <p> - Was added 7 points for ElTuneado009 (in the Subsea race), as he was leading when his connection dropped in lap 14</p>
                    </div>
                </Details>

                <Details title="1 - Calendar">
                    <p>All rounds will be started on a <b>Saturday, at 16:00 UTC</b> (converted times to your region in: <a href="https://www.timeanddate.com/worldclock/fixedtime.html?msg=STK+Enduro+Tournament%27s+races+start+time&iso=20261010T16&p1=1440" target="_blank">Time zone converter</a>).</p>
                    <p><i>Click in any races wrote here to watch its recording</i></p>
                    <h3 className='font-bold'>1.1 Opening stage</h3>
                    <p>All these races will be played in <b>normal</b> direction!</p>
                    <ul>
                        <li className='text-green-200'>
                            <a className='font-bold' href={VideoLinks.enduro1st.number1}>
                                October 3: <span className='text-green-300 hover:text-green-400'>STK Enterprise 20 laps – Cornfield Crossing 20 laps;</span>
                            </a>
                        </li>
                        <li className='text-green-200'>
                            <a className='font-bold' href={VideoLinks.enduro1st.number2}>
                                October 10: <span className='text-green-300 hover:text-green-400'>Lost Chasm 20 laps – Imminent Cold Effects 20 laps (both add-ons);</span>
                            </a>
                        </li>
                        <li className='text-green-200'>
                            <a className='font-bold' href={VideoLinks.enduro1st.number3}>
                                October 17: <span className='text-green-300 hover:text-green-400'>Northern Resort 20 laps – Supertux Raceway 20 laps (add-on).</span>
                            </a>
                        </li>
                    </ul>

                    <h3 className='font-bold'>1.2 Closing stage</h3>
                    <p>All these races will be played in <b>reverse</b> direction!</p>
                    <ul>
                        <li className='text-green-200'>
                            <a className='font-bold' href={VideoLinks.enduro1st.number4}>
                                October 31: <span className='text-green-300 hover:text-green-400'>Hacienda 20 laps – Shifting Sands 20 laps;</span>
                            </a>
                        </li>
                        <li className='text-green-200'>
                            <a className='font-bold' href={VideoLinks.enduro1st.number5}>
                                November 7: <span className='text-green-300 hover:text-green-400'>Tux Tollway 20 laps – Green Valley 20 laps (was cancelled for these reasons: </span>
                            </a>
                            <a className='font-extrabold text-green-300 hover:text-green-400' href="https://forum.supertuxkart.net/thread-437-post-1319.html#pid1319" target='_blank'>click here
                            </a>
                        </li>
                        <li className='text-green-200'>
                            <a className='font-bold' href={VideoLinks.enduro1st.number6} target='_blank'>
                                November 14: <span className='text-green-300 hover:text-green-400'>Antediluvian Abyss 20 laps – Subsea 12 laps (add-on).</span>
                            </a>
                        </li>
                    </ul>
                </Details >

                <Details title="2 - Scoring system">
                    <p>The tournament will use the following basic system (based on F1 2000s system): </p>
                    <div className='mt-2 mb-2 text-lime-400'>
                        <p>(1st - +10 points)</p>
                        <p>(2nd - +8 points)</p>
                        <p>(3rd - +6 points)</p>
                        <p>(4th - +5 points)</p>
                        <p>(5th - +4 points)</p>
                        <p>(6th - +3 points)</p>
                        <p>(7th - +2 points)</p>
                        <p>(8th - +1 points)</p>
                    </div>
                    <p>If you have <b>a disconnection for game or network issues</b>, you can receive a <b>part of the points</b> based on this equation:</p>
                    <p><i>Points for the position you had when disconnecting * (Your completed laps / 20 [number of laps of a entire race])</i></p>
                    <p className="text-green-200">Example: I was the 3rd in lap 15/20 when I lost my connection:<br />6 * (15/20) = 6 * 0.75 = 4.5 points</p>
                    <p className="mt-2 font-bold">We won't add points for fastest laps.</p>
                </Details>

                <Details title="3 - Rules">
                    <h3 className='font-bold'>3.1 Schedule</h3>
                    <ul>
                        <li className='text-green-200'>All rounds will start on a Saturday, at 16:00 UTC (converted times to your region in: <a className='text-green-400 hover:text-green-500' href="https://www.timeanddate.com/worldclock/fixedtime.html?msg=STK+Enduro+Tournament%27s+races+start+time&iso=20261010T16&p1=1440" target="_blank">Time zone converter</a>).</li>
                        <li className='text-green-200'> The first race will start at most 5 minutes after the scheduled time (to wait for more players), and the second race will start after a break of 5–7 minutes, as it's exhausting to play two 20 laps races  without resting a little :)</li>
                        <li className='text-green-200'>The majority of the races are planned to have 20 laps, so each race will likely last 20–30 minutes.</li>
                    </ul>

                    <h3 className='font-bold'>3.2 Add-on tracks</h3>
                    <ul>
                        <li className='text-green-200'>Some rounds will contain some add-on tracks. You MUST have these add-ons installed. If not, you won't be able to play on these tracks (you can just spectate in this case).</li>
                        <li className='text-green-200'>You can install these add-ons <a className='text-green-400 hover:text-green-500' href="https://github.com/Gustanator/stk-enduro-archive/releases/tag/addons" target="_blank">here</a>. In the server motd, there will be a direct link to install the add-ons  inside the game.</li>
                    </ul>

                    <h3 className='font-bold'>3.3 Prohibited behaviour list</h3>
                    <ul>
                        <li className='text-green-200'> Don't drive in the reverse direction of the players (or do anything that will disturb, like stopping in the middle of the track without any reason). If you try to do this, well… the server (that was modded by Heuchi1/kimden) will just kick you :)</li>
                        <li className='text-green-200'> Don't offend anyone with extremely heavy words (racism or another type of prejudice, many swear words directed at some players, the organizers or anyone else, or any big scuffle). If you dare to do this, you can be banned for the rest of the tournament or, in worse cases, of all future events.</li>
                    </ul>
                    <p className='text-green-300'><i>Depending on your behaviour, organizers may report you to STK admins, and the consequences can be even bigger for you.</i></p>
                </Details>

                <Details title="4 - Suggestions">
                    <p>If you want to give us suggestions for this event (and futures events also), send an email here: <a className='text-green-400 hover:text-green-500' href='mailto:sewerfox456@proton.me' target="_blank">sewerfox456@proton.me</a></p>
                </Details>
            </div>
        </>
    )
}
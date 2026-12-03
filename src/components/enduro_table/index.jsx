import { useEffect, useState } from 'react'
import Papa from "papaparse"
import '../../global.css'

export function EnduroTable({ children, csvArray, cols, allowDropping, scoringSystem }) {
    const [resultsTable, setResultsTable] = useState([])

    useEffect(() => {
        async function createTables() {
            const wholeTable = []

            for (const files of csvArray) {

                const file = await fetch(files)
                const csvData = await file.text()
                const parsed = await Papa.parse(csvData, { header: false, })

                wholeTable.push(parsed.data)
            }

            setResultsTable(wholeTable)
        }

        createTables()
    }, [])

    function joinTables(array) {
        const players = new Map()
        let allTracks = []

        let parsedTracks = []

        for (const table of array) {
            for (const row of table) {
                if (!row || row.length === 0 || row[0] === '') continue

                if (row[0] === 'Player' && row[1] === 'ExtraPoints') {
                    parsedTracks = row.slice(2)
                    for (const track of parsedTracks) {
                        if (!allTracks.includes(track)) allTracks.push(track)
                    }
                    continue
                }

                const [name, extraPointsRaw, ...results] = row
                const extraPoints = Number(extraPointsRaw) || 0

                if (!players.has(name)) {
                    players.set(name, {
                        player: name,
                        extraPoints: 0,
                        results: {}
                    })
                }

                const player = players.get(name)
                player.extraPoints += extraPoints

                parsedTracks.forEach((track, idx) => {
                    if (results[idx] !== undefined) {
                        player.results[track] = results[idx]
                    }
                })
            }
        }

        const playersArray = Array.from(players.values())

        const finalTable = [
            ['Player', 'ExtraPoints', ...allTracks],
            ...playersArray.map((info) => [
                info.player,
                info.extraPoints,
                ...allTracks.map((track) => info.results[track] ?? 'absent')
            ])
        ]

        return finalTable
    }

    const data = joinTables(resultsTable)

    for (let i = 1; i <= data.length - 1; i++) {
        let playerResults = structuredClone(data[i])
        // Convert all playerResults entries to points

        for (let j = 0; j <= playerResults.length; j++) {
            if (playerResults[j] === "1st") {
                playerResults[j] = scoringSystem[1]
            } else if (playerResults[j] === "2nd") {
                playerResults[j] = scoringSystem[2]
            } else if (playerResults[j] === "3rd") {
                playerResults[j] = scoringSystem[3]
            } else if (playerResults[j] === "---" ||
                playerResults[j] === "absent" ||
                playerResults[j] === "withdrew" ||
                playerResults[j] === "disconnection") {
                playerResults[j] = scoringSystem[0]
            } else {
                for (let k = 4; k <= scoringSystem.length - 1; k++) {
                    let positionString = k + "th"

                    if (playerResults[j] === positionString) {
                        playerResults[j] = scoringSystem[k]
                    }
                }
            }
        }

        // Dropped-points system parsing
        if (allowDropping > 0) {
            const playerName = playerResults[0]

            const playerEarnedPoints = playerResults.filter(point => typeof point === "number").sort((a, b) => b - a)

            const playerBadPositions /* Anything beyond the last loops could parse */ = playerResults.filter(
                (point) => typeof point === "string" && point !== playerName)

            let droppedPlayerResults = [playerName, ...playerEarnedPoints, ...playerBadPositions]

            for (let i = 0; i <= allowDropping; i++)
                droppedPlayerResults.pop()

            let sumOfPoints = droppedPlayerResults.reduce((acc, entry) => {
                if (typeof (entry) != "number") return acc
                else return acc + entry
            }, 0)

            data[i].push(sumOfPoints)
        } else {
            let sumOfPoints = playerResults.reduce((acc, entry) => {
                if (typeof (entry) != "number") return acc
                else return acc + entry
            }, 0)

            data[i].push(sumOfPoints)
        }
    }

    // Sorting the table
    let formatedTable = data.sort((a, b) => b[cols - 2] - a[cols - 2])

    const table = []

    const getCellClass = (text) => {
        if (text === "1st") return "rank-1st"
        if (text === "2nd") return "rank-2nd"
        if (text === "3rd") return "rank-3rd"
        if (text === "4th" ||
            text === "5th") return "rank-th"
        if (text === "---") return "rank-null"
        if (text === "absent") return "rank-absent"
        if (text === "withdrew" ||
            text === "disconnection") return "rank-withdrew"
        return ""
    }

    const getPositionClass = (position) => {
        if (position === 1) return "rank-1st"
        if (position === 2) return "rank-2nd"
        if (position === 3) return "rank-3rd"
        if (position === 4 ||
            position === 5) return "rank-th"
        return ""
    }

    const pontuation = cols - 2

    for (let i = 1; i < formatedTable.length - 1; i++) {
        table.push(<p className={getPositionClass(i)}>{i}</p>)
        table.push(<p className={getPositionClass(i)}>{formatedTable[i][0]}</p>)
        table.push(<p className={getPositionClass(i)}>{formatedTable[i][pontuation]}</p>)
        for (let j = 1; j < children.length - 2; j++) {
            table.push(<p className={getCellClass(formatedTable[i][j])}>{formatedTable[i][j]}</p>)
        }
    }

    document.querySelector(':root').style.setProperty('--num-cols', cols - 3)

    return (
        <div className='w-fit max-w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md text-left'>
            <div className='w-fit bg-green-600 text-sm ranking-enduro'>
                {children}
            </div>
            <div className='ranking-enduro'>
                {table}
            </div>
        </div>
    )
}
import { useEffect, useState } from 'react'
import Papa from "papaparse"
import '../../global.css'

export function RankingTable({ children, csvUrl, cols }) {
    const [resultsTable, setResultsTable] = useState([])

    useEffect(() => {
        const handleRankingTable = async (url) => {
            const file = await fetch(url)
            const csvData = await file.text()
            await Papa.parse(csvData, {
                header: false,
                complete: (parsed) => {
                    // Sending results for post-processing
                    setResultsTable(parsed.data)
                }
            })
        }

        handleRankingTable(csvUrl)
    }, [])

    const table = []

    const getPositionClass = (position) => {
        if (position === 1) return "rank-1st"
        if (position === 2) return "rank-2nd"
        if (position === 3) return "rank-3rd"
        if (position === 4 ||
            position === 5) return "rank-th"
        return ""
    }

    for (let i = 1; i < resultsTable.length - 1; i++) {
        table.push(<p className={getPositionClass(i)}>{i}</p>)
        for (let j = 0; j < children.length - 1; j++) {
            table.push(<p className={getPositionClass(i)}>{resultsTable[i][j]}</p>)
        }
    }

    document.querySelector(':root').style.setProperty('--num-cols', cols - 3)

    return (
        <div className='w-fit max-w-11/12 m-auto mt-3 mb-3 overflow-x-auto border-2 border-green-600 rounded-md text-left'>
            <div className='w-fit bg-green-600 text-sm ranking-single'>
                {children}
            </div>
            <div className='ranking-single'>
                {table}
            </div>
        </div>
    )

}
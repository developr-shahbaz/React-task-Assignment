import { useState } from "react"

function Marks() {
    const [Marks, setMarks] = useState("")
    
    return (
        <>

            <h1>enter marks</h1>
            <input type="number"
                value={Marks}
                onChange={(e) => setMarks(e.target.value)} />
            <h1>{Marks}</h1>

        </>
    )
}
export default Marks
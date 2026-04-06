
    
        

function MarksInput() {
  const [marks, setMarks] = useState("");

  const handleChange = (e) => {
    setMarks(e.target.value);
  };

  return (
    <div>
      <h2>Enter Your Marks</h2>
      
      <input
        type="number"
        placeholder="Enter marks"
        value={marks}
        onChange={handleChange}
      />
        
    
    )
}


export default Marksinput
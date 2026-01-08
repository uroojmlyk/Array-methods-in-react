function App (){
     const urooj = [
    { name: "Urooj", worth: "25 billion dollars", work: "developer" },
    { name: "ali", worth: "50 billion dollars", work: "developer" },
    { name: "rida", worth: "100 billion dollars", work: "developer" },
    { name: "zainab", worth: "300 billion dollars", work: "developer" },
  ];
  return(
    <div className="text-center p-6">
        <h1 className="text-orange-500 text-3xl font-bold mb-6 ">FORBES BILLIONAIRES <br /> LIST</h1>

{urooj.map((item ,index)=>(
    <div key={index}>
<p>name; {item.name} </p>
<p>worth; {item.worth} </p>
<p>work; {item.work} </p>

    </div>
)


)}
</div>
  )
}
export default App;
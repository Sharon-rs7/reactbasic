function Header() {
  return (
    <div style={{
    display:"flex",
    flexDirection:"column",
    alignItems:"center"
}}>
      <h1 style={{lineHeight:"1.1"}}><b>
        Good Morning! <br />
        Welcome To my <br />
        Wipro Dashboard!
    </b></h1>


      <div style={{
        border: "1px solid white",
        padding: "10px",
        marginBottom: "20px",
        width:"450px"
      }}>

        <h2>Employee Profile</h2>

        <p>Name: Sharon</p>
        <p>Employee Id: 717824i356</p>
        <p>Dept: AD</p>

      </div>

      <div style={{
        border: "1px solid white",
        padding: "10px",
        marginBottom: "20px",
        width:"450px",
        
      }}>

        <h2>Current Projects</h2>

        <ul>
          <li>Advanced Threat Protection</li>
          <li>Legacy Mainframe Optimization</li>
          <li>AI/ML Predictive</li>
          <li>Data Privacy Security</li>
        </ul>

      </div>

      <div style={{
        border: "1px solid white",
        padding: "10px",
        width:"450px"
      }}>

        <h2>Team Notice</h2>

        <p style={{ color: "red" }}>
          ⚠️ Product Strategy Call @ 11:30 AM!
        </p>

      </div>

      <p>Contact: sharonrobert526@gmail.com | +91 XXXXXXXXX</p>
      <p>WIPROTECHNOLOGY CHENNAI</p>

    </div>
  )
}

export default Header
import React from "react";
import "./App.css";

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      Person: {
        fullName: "Cristiano Ronaldo",
        bio: "Professional football player, the GOAT.",
        imgSrc: "https://hips.hearstapps.com/hmg-prod/images/cristiano-ronaldo-of-portugal-during-the-uefa-nations-news-photo-1748359673.pjpeg?crop=0.610xw:0.917xh;0.317xw,0.0829xh&resize=640:*",
        profession: "Football Legend"
      },
      show: false,
      time: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({ time: prev.time + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    const { Person, show, time } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>React State Checkpoint</h1>

        {/* TIME COUNTER */}
        <h3>Time since mount: {time} seconds</h3>

        {/* BUTTON */}
        <button 
          onClick={this.toggleShow} 
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            cursor: "pointer",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#333",
            color: "white",
            fontSize: "16px"
          }}
        >
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {/* PROFILE */}
        {show && (
          <div 
            style={{
              border: "1px solid #ddd",
              width: "300px",
              margin: "30px auto",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 0 10px rgba(0,0,0,0.2)"
            }}
          >
            <img 
              src={Person.imgSrc} 
              alt="profile"
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h2>{Person.fullName}</h2>
            <h4>{Person.profession}</h4>
            <p>{Person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;

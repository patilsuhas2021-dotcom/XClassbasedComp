import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    // Initial state
    this.state = {
      count: 0,
    };
  }

  // Increment function
  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  // Decrement function
  handleDecrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  render() {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "50px",
          fontFamily: "Arial",
        }}
      >
        <h1>Counter App</h1>

        {/* Count Display */}
        <h2>Count: {this.state.count}</h2>

        {/* Increment Button */}
        <button onClick={this.handleIncrement}>
          Increment
        </button>

        {/* Decrement Button */}
        <button
          onClick={this.handleDecrement}
          style={{ marginLeft: "10px" }}
        >
          Decrement
        </button>
      </div>
    );
  }
}

export default App;
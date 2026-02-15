import React, { Component } from "react";

export class StatisticksFn extends React.Component {
  state = {
    good: 0,
    neutral: 0,
    bad: 0,
  };
  handleGoodPlus = () => {
    this.setState((prevState) => {
      return {
        good: (prevState.good += 1),
      };
    });
  };
  handleNeutralPlus = () => {
    this.setState((prevState) => {
      return {
        neutral: (prevState.neutral += 1),
      };
    });
  };
  handleBadPlus = () => {
    this.setState((prevState) => {
      return {
        bad: (prevState.bad += 1),
      };
    });
  };
  countTotalFeedback = () => {
    return this.state.good + this.state.neutral + this.state.bad;
  };
  positivePercentage = () => {
    const total = this.state.good + this.state.neutral + this.state.bad;
    return Math.floor((this.state.good * 100) / total);
  };
  render() {
    return (
      <>
        <h1>Please leave feedback</h1>
        <button onClick={this.handleGoodPlus}>Good</button>
        <button onClick={this.handleNeutralPlus}>Neutral</button>
        <button onClick={this.handleBadPlus}>Bad</button>
        <hr />
        <h2>Statistics</h2>
        <p>Good: {this.state.good}</p>
        <p>Neutral: {this.state.neutral}</p>
        <p>Bad: {this.state.bad}</p>
        <p>Total: {this.countTotalFeedback()}</p>
        <p>Positive percentage: {this.positivePercentage()}%</p>
      </>
    );
  }
}

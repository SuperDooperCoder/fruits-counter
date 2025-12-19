// Write your code here
import {Component} from 'react'
import './index.css'

class FruitsCounter extends Component {
  state = {mangoCount: 0, bananaCount: 0}

  eatMango = () => {
    this.setState(prevState => ({mangoCount: prevState.mangoCount + 1}))
  }

  eatBanana = () => {
    this.setState(prevState => ({bananaCount: prevState.bananaCount + 1}))
  }

  render() {
    const {mangoCount, bananaCount} = this.state
    return (
      <div className="main-container">
        <div className="content-container">
          <h1 className="main-heading">
            Bob ate <span className="count-text">{mangoCount}</span> mangoes{' '}
            <span className="count-text">{bananaCount}</span> bananas
          </h1>
          <div className="image-counter-container">
            <div className="image-counter-card">
              <img
                alt="mangoImage"
                className="image"
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
              />
              <button onClick={this.eatMango} className="button" type="button">
                Eat Mango
              </button>
            </div>
            <div className="image-counter-card">
              <img
                alt="bananaImage"
                className="image"
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
              />
              <button onClick={this.eatBanana} className="button" type="button">
                Eat Banana
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default FruitsCounter

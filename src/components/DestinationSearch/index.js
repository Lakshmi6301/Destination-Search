// Write your code here
import {Component} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

class DestinationSearch extends Component {
  state = {
    searchInput: '',
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  getFilteredDestinations = () => {
    const {destinationsList} = this.props
    const {searchInput} = this.state

    return destinationsList.filter(destination =>
      destination.name.toLowerCase().includes(searchInput.toLowerCase())
    )
  }

  render() {
    const searchResults = this.getFilteredDestinations()

    return (
      <div className="app-container">
        <div className="destination-search-container">
          <h1 className="title">Destination Search</h1>
          <div className="search-input-container">
            <input
              type="search"
              className="search-input"
              placeholder="Search"
              onChange={this.onChangeSearchInput}
            />
            <img
              src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
              alt="search icon"
              className="search-icon"
            />
          </div>
          <ul className="destinations-list">
            {searchResults.map(destination => (
              <DestinationItem key={destination.id} destinationDetails={destination} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default DestinationSearch

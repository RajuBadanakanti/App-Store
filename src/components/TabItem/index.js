// Write your code here

import './index.css'

const TabItem = props => {
  const {tabDetails, onChangeActiveTab, isActiveTab} = props
  const {tabId, displayText} = tabDetails
  const onChangeTabSection = () => {
    onChangeActiveTab(tabId)
  }

  const activeTabClass = isActiveTab ? 'active-tab-button ' : ''
  const activeTabLine = isActiveTab ? 'active-tab-line' : ''

  return (
    <li className="tab-list-item-container">
      <button
        type="button"
        className={`tab-button ${activeTabClass}`}
        onClick={onChangeTabSection}
      >
        {displayText}
      </button>
      <hr className={`tab-line ${activeTabLine}`} />
    </li>
  )
}
export default TabItem

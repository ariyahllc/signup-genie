import { BellIcon, SearchIcon } from '../icons'

export default function TopBar() {
  return (
    <header className="sg-topbar">
      <div className="sg-search">
        <SearchIcon size={18} />
        <input placeholder="Search events &amp; causes" aria-label="Search events and causes" />
      </div>
      <div className="sg-spacer" />
      <button className="sg-icon-btn" aria-label="Notifications">
        <BellIcon size={19} />
      </button>
      <div className="sg-userchip">
        <div className="sg-user-name">
          <b>Maya Ellison</b>
          <span>Bayshore</span>
        </div>
        <div className="sg-avatar">M</div>
      </div>
    </header>
  )
}

import './Settings.css'

export default function Settings() {
  return (
    <div className="settings">
      <div className="settings-1">
      Settings
      </div>
      <div className="frame-1037">
        <div className="email">
          <div className="input-content">
            <div className="frame-1036">
              <img className="profile" src="assets/vectors/Profile_x2.svg" />
            </div>
            <span className="placeholder">
            Name
            </span>
          </div>
        </div>
        <div className="password">
          <div className="input-content-1">
            <div className="frame-2">
              <div className="lock">
                <img className="group-1" src="assets/vectors/Group9_x2.svg" />
              </div>
              <div className="placeholder-1">
              Update Email
              </div>
            </div>
            <div className="view">
              <img className="group" src="assets/vectors/Group3_x2.svg" />
            </div>
          </div>
        </div>
        <div className="frame-1038">
          <div className="inputs">
            <div className="password-1">
              <div className="input-content-2">
                <div className="frame-21">
                  <div className="lock-1">
                    <img className="group-3" src="assets/vectors/Group6_x2.svg" />
                  </div>
                  <div className="placeholder-2">
                  Old Password
                  </div>
                </div>
                <div className="view-1">
                  <img className="group-2" src="assets/vectors/Group13_x2.svg" />
                </div>
              </div>
            </div>
            <div className="password-2">
              <div className="input-content-3">
                <div className="frame-22">
                  <div className="lock-2">
                    <img className="group-5" src="assets/vectors/Group8_x2.svg" />
                  </div>
                  <div className="placeholder-3">
                  New Password
                  </div>
                </div>
                <div className="view-2">
                  <img className="group-4" src="assets/vectors/Group_x2.svg" />
                </div>
              </div>
            </div>
          </div>
          <div className="frame-34">
            <div className="button">
              <span className="label">
              Update
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="frame-6">
        <div className="iconly-light-logout">
          <img className="logout" src="assets/vectors/Logout_x2.svg" />
        </div>
        <span className="log-out">
        Log out
        </span>
      </div>
    </div>
  )
}
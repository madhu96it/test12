import './PostLoginScreen.css'

export default function PostLoginScreen() {
  return (
    <div className="post-login-screen">
      <div className="horizontal-border">
        <div className="button-menu">
          <span className="dewank-rastogis-workspace">
          Dewank Rastogi&#39;s workspace
          </span>
        </div>
      </div>
      <div className="container">
        <div className="container-1">
          <div className="button">
            <div className="margin">
              <img className="svg" src="assets/vectors/Svg11_x2.svg" />
            </div>
            <div className="container-2">
              <span className="create-afolder">
              Create a folder
              </span>
            </div>
          </div>
        </div>
        <div className="list">
          <div className="button-1">
            <img className="svg-1" src="assets/vectors/Svg15_x2.svg" />
            <div className="margin-1">
              <span className="create-atypebot">
              Create a typebot
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
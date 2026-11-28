import './LoginScreen.css'

export default function LoginScreen() {
  return (
    <div className="login-screen">
      <img className="ellipse-1" src="assets/vectors/Ellipse1_x2.svg" />
      <img className="ellipse-2" src="assets/vectors/Ellipse21_x2.svg" />
      <img className="arrow-back-1" src="assets/vectors/ArrowBack1_x2.svg" />
      <div className="container-2">
        <img className="group-2" src="assets/vectors/Group21_x2.svg" />
        <div className="container-3">
          <div className="group-1">
            <div className="email-form">
              <div className="email">
              Email
              </div>
              <div className="container-1">
                <span className="enter-your-email">
                Enter your email
                </span>
              </div>
            </div>
            <div className="password-form">
              <div className="password">
              Password
              </div>
              <div className="container">
                <span className="container">
                **********
                </span>
              </div>
            </div>
            <div className="sign-in-button">
              <span className="log-in">
              Log In
              </span>
            </div>
          </div>
          <p className="dont-have-an-account-register-now">
          <span className="dont-have-an-account-register-now-sub-0"></span><span></span>
          </p>
        </div>
      </div>
    </div>
  )
}
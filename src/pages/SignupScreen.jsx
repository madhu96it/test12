import './SignupScreen.css'

export default function SignupScreen() {
  return (
    <div className="signup-screen">
      <img className="ellipse-1" src="assets/vectors/Ellipse11_x2.svg" />
      <img className="ellipse-2" src="assets/vectors/Ellipse2_x2.svg" />
      <img className="arrow-back" src="assets/vectors/ArrowBack_x2.svg" />
      <div className="container-2">
        <img className="group-2" src="assets/vectors/Group2_x2.svg" />
        <div className="group-1">
          <div className="email-form">
            <div className="username">
            Username
            </div>
            <div className="container-3">
              <span className="enter-ausername">
              Enter a username
              </span>
            </div>
          </div>
          <div className="email-form-1">
            <div className="email">
            Email
            </div>
            <div className="container-1">
              <span className="enter-your-email">
              Enter your email
              </span>
            </div>
          </div>
          <div className="password-form-1">
            <div className="password">
            Password
            </div>
            <div className="container">
              <span className="container">
              **********
              </span>
            </div>
          </div>
          <div className="password-form">
            <div className="confirm-password">
            Confirm Password
            </div>
            <div className="container-4">
              <span className="container-1">
              **********
              </span>
            </div>
            <span className="enter-same-password-in-both-fields">
            enter same password in both fields
            </span>
          </div>
          <div className="sign-in-button">
            <span className="sign-up">
            Sign Up
            </span>
          </div>
        </div>
      </div>
      <p className="already-have-an-account-login">
      <span className="already-have-an-account-login-sub-0"></span><span></span>
      </p>
    </div>
  )
}
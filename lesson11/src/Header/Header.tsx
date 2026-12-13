import logo from '../assets/react.svg';

import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="site-identity">
        <div className="img-block">
          <img src={logo} />
        </div>
        <h1>Site name</h1>
      </div>
      <div className="sign">
        <button className="primary">Sign in</button>
        <button className="secondary">Sign up</button>
      </div>
    </header>
  );
}

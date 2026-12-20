import "./Button.scss";

const Button = ({ children, href, className = "" }) => (
  <a className={`button ${className}`.trim()} href={href}>
    {children}
  </a>
);

export default Button;

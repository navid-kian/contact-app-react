import style from "./Header.module.css";
function Header() {
  return (
    <div className={style.container}>
      <h1>Contact App</h1>
      <p>
        <a href="https://botostart.ir">botostart</a> | React.js App
      </p>
    </div>
  );
}
export default Header;

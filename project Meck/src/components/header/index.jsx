import styles from "./style.module.css";
import MeckIcon from "../../assets/icons/meck-icon.svg";

function Header() {
  return (
    <header className={styles.header}>
      <img src={MeckIcon} alt="Meck Icon" />
      <nav>
        <ul className={styles.navList}>
          <li>Главная</li>
          <li>Музыка</li>
          <li>Сообщества</li>
          <li>Друзья</li>
        </ul>
      </nav>
    </header>
  );
}
export default Header;

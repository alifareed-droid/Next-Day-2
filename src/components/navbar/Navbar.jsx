import Link from "next/link"
import Links from "./links/Links"
import styles from "./navbar.module.css"

const Navbar = () => {
  return (
    <div className={styles.container}>
      <div>Logo</div>
      <div>
        <Link href="/Dashboard">Dashboard</Link>
        <Link href="/Settings">Settings</Link>
        <Link href="/User">User</Link>
      </div>
    </div>
  )
}

export default Navbar
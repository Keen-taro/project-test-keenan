export default function Header() {
  return (
    <div>
        <div class="absolute top-0 right-0 left-0">
            <header style={styles.header}>
                <div style={styles.logo}> ChangeLogo </div>
                <nav>
                    <ul style={styles.navList}>
                    <li><a href="#home" style={styles.navLink}>Work</a></li>
                    <li><a href="#about" style={styles.navLink}>About</a></li>
                    <li><a href="#services" style={styles.navLink}>Services</a></li>
                    <li><a href="#contact" style={styles.navLink}>Ideas</a></li>
                    <li><a href="#contact" style={styles.navLink}>Careers</a></li>
                    <li><a href="#contact" style={styles.navLink}>Contact</a></li>
                    </ul>
                </nav>
            </header>
        </div>
    </div>
    
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 5rem',
    height: '90px',
    backgroundColor: '#ff5e00',
    color: '#fff'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  navList: {
    display: 'flex',
    gap: '1.5rem',
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  navLink: {
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '1rem',
  },
};
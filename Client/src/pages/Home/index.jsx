// Client/src/pages/Home/index.jsx
import styles from './styles.module.css';

function Home({ user }) {
  const apiUrl = import.meta.env.VITE_API_URL;

  const logout = () => {
    window.location.href = `${apiUrl}/auth/logout`;
  };

  if (!user) return null;

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Welcome Back!</h1>
      <div className={styles.form_container}>
        <div className={styles.left}>
          <img className={styles.img} src="/images/profile.jpg" alt="profile" />
        </div>
        <div className={styles.right}>
          <h2 className={styles.from_heading}>Profile</h2>
          <img src={user.picture} alt="profile" className={styles.profile_img} />
          <input type="text" defaultValue={user.name} className={styles.input} />
          <input type="email" defaultValue={user.email} className={styles.input} />
          <button className={styles.btn} onClick={logout}>Log Out</button>
        </div>
      </div>
    </div>
  );
}

export default Home;

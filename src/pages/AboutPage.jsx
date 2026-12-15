import styles from "./AboutProfilePage.module.css"

function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <h1 className={styles.title}>About</h1>
 
        <p className={styles.intro}>
          This is a simple React application that helps users organize and
          manage their daily tasks.
        </p>
 
        <h2>App Features</h2>
 
        <p>The app allows users to:</p>
 
        <ul>
          <li>Create, edit, and delete tasks</li>
          <li>Mark tasks as completed or active</li>
          <li>Filter tasks based on their status</li>
        </ul>
 
        <p>
          It also provides user authentication, allowing users to log in and
          log out securely.
        </p>
 
        <h2>Technologies Used</h2>
 
        <p>The app is built using:</p>
 
        <ul>
          <li>Vite</li>
          <li>React</li>
          <li>React Router</li>
          <li>Backend API</li>
        </ul>
      </section>
    </div>
  )
}
 
export default AboutPage


function AboutPage() {
  return (
    <div>
      <section>
        <h1>About Page</h1>

        <p>
          <h2>About the App</h2>
          This is a simple React application that helps users organize and
          manage their daily tasks.
        </p>
      </section>

      <section>
        <h2>App Features</h2>
        <p>
          The app allows users to:
          <ul>
            <li>Create, edit, and delete tasks</li>
            <li>Mark tasks as completed or active</li>
            <li>Filter tasks based on their status</li>
          </ul>
          It also provides user authentication, allowing users to log in and log
          out securely. 
        </p>
      </section>

      <section>
        <h2>Technologies Used</h2>
        <p>
          The app is built using the following technologies:
          <ul>
            <li>Vite</li>
            <li>React</li>
            <li>React Router</li>
            <li>Backend API</li>
          </ul>
        </p> 
      </section>
    </div>
  )
}

export default AboutPage

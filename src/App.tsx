function App() {
  return (
    <div>
      <h1>CICD JENKINS DEMO</h1>
      <p>
        Jenkins source code uses Git repo and set branch <u>/main</u>, poll SCM triggers option
        <code>* * * * *</code>, build step add build step
        <b> Windows batch command</b>:  
      </p>

      <pre>
        call npm install{"\n"}
        call npm run dev{"\n"}
        rmdir "C:\......tomcat9\webapps\jenkinsfrontdemo"{"\n"}
        mkdir "C:\......tomcat9\webapps\jenkinsfrontdemo"{"\n"}
        xcopy path
      </pre>

      <p>
        Build step add build step <b>Windows batch command</b>:
      </p>

      <pre>
        stop tomcat 9{"\n"}
        start tomcat 9
      </pre>
    </div>
  );
}

export default App;

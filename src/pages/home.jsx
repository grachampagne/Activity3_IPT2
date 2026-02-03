const Home = () => (
    <div>
      <div>
        <div>
          <h1>
            Q1: Why must the &lt;BrowserRouter&gt; wrap your &lt;App/&gt;?
          </h1>
        </div>
        <div>
          <p>
            BrowserRouter enables routing features for all child components. Without it, components like Link or Route won't work.
          </p>
        </div>

        <div>
            <h1>Q2: What happens to the rest of your application if a component tries to use a Link but isn't inside a Router</h1>
        </div>
         <div>
             <p>
                If a component tries to use a Link but isn't inside a Router, React will throw an error because the Link component requires access to the routing context provided by BrowserRouter. This error prevents the application from functioning properly.
             </p>
         </div>
        
        <div>
            <h1>Q3: What is the specific job of the &lt;Routes&gt; container versus an individual &lt;Route&gt;</h1>
        </div>
         <div>
             <p>
                The &lt;Routes&gt; container is responsible for managing and rendering the appropriate &lt;Route&gt; component based on the current URL. Each individual &lt;Route&gt; defines a specific path and what component to render when that path is matched.
             </p>
         </div>

      </div>
    </div>
  );

export default Home;

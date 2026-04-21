import "./App.css";

function App() {
  return (
    <div>

      <div class="aa">
        <div class="ss">Start Bootstrap</div>
        <div class="hh">
          <div>Home</div>
          <div>About</div>
          <div>Contact</div>
          <div>Blog</div>
        </div>
      </div>

      {/* HEADER */}
      <header className="header">
        <h1>Welcome to Blog Home!</h1>
        <p>A Bootstrap 5 starter layout for your next blog homepage</p>
      </header>

      <div className="container">

        {/* LEFT */}
        <div className="main">
          <div className="card">
            <div class="rasm">850 x 350</div>

            <div className="card-body">
              <span className="date">January 1, 2023</span>
              <h2>Featured Post Title</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Reiciendis aliquid atque, nulla?
              </p>

              <button>Read more →</button>
            </div>
          </div>


        <div class="haa">
          <div className="cardw">
            <div class="rasmw">700 x 350</div>

            <div className="card-bodyw">
              <span className="datew">January 1, 2023</span>
              <h2>Post Title</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Reiciendis aliquid atque, nulla?
              </p>

              <button>Read more →</button>
            </div>
          </div>

          <div className="cardw">
            <div class="rasmw">700 x 350</div>

            <div className="card-bodyw">
              <span className="datew">January 1, 2023</span>
              <h2>Post Title</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Reiciendis aliquid atque, nulla?
              </p>

              <button>Read more →</button>
            </div>
          </div>
        </div>

        <div class="haa">
          <div className="cardw">
            <div class="rasmw">700 x 350</div>

            <div className="card-bodyw">
              <span className="datew">January 1, 2023</span>
              <h2>Post Title</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Reiciendis aliquid atque, nulla?
              </p>

              <button>Read more →</button>
            </div>
          </div>

          <div className="cardw">
            <div class="rasmw">700 x 350</div>

            <div className="card-bodyw">
              <span className="datew">January 1, 2023</span>
              <h2>Post Title</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Reiciendis aliquid atque, nulla?
              </p>

              <button>Read more →</button>
            </div>
          </div>
        </div>  

        <div class="dd"></div>  

        <div class="joo">
          <div class="f1">Newer</div>
          <div class="f2">1</div>
          <div class="f3">2</div>
          <div class="f4">3</div>
          <div class="f5">...</div>
          <div class="f6">15</div>
          <div class="f7">Older</div>
       </div>   

  

        </div>

        {/* RIGHT */}
        <aside className="sidebar">

          <div className="widget">
            <h3>Search</h3>
            <div className="search-box">
              <input type="text" placeholder="Enter search term..." />
              <button>Go!</button>
            </div>
          </div>

          <div className="widget">
            <h3>Categories</h3>
            <div className="links">
          <div>Web Design</div>
           <div>HTML</div>
           <div>Freebies</div>
           <div>JavaScript</div>
           <div>CSS</div>
           <div>Tutorials</div>
          </div>
          </div>

          <div className="widget">
            <h3>Side Widget</h3>
            <p>
              You can put anything you want inside of these side widgets.
              They are easy to use.
            </p>
          </div>

        </aside>

            

      </div>
        <div class="kk">Copyright © Your Website 2023</div>

    </div>
  );
}

export default App;
import React from 'react'

const Navbar = () => {
  return (
    <div> 
        {/* NAVBAR */}
    <header className="navbar">
        <div className="logo">logo</div>

        <nav>
            <ul>
                <li><a href="#">Home</a></li>

                <li class="dropdown">
                    <a href="#">Services ▼</a>
                    <div class="dropdown-content">
                        <a href="#">Service 1</a>
                        <a href="#">Service 2</a>
                        <a href="#">Service 3</a>
                    </div>
                </li>

                <li><a href="#">Contact Us</a></li>

                <li><button class="login-btn">Login</button></li>
            </ul>
        </nav>
    </header>
</div>
  )
}

export default Navbar
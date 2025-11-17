const Navbar = () => {
    return (
        <nav className="navbar">
            <h2>My Navbar</h2>
            <div className="links">
                <a href="#home">Home</a>
                <a href="/create" style={{
                    color: "white",
                    backgroundColor: "#f1356d",
                    borderRadius:"8px"
                }}>New app</a>
               
            </div> 
        </nav>
    );
}
 
export default Navbar;
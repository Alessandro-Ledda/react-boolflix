function MainHeader() {
    return (
        <header>
            <div className="header-content">
                <div className="title-log">
                    <h1>BOOLFLIX</h1>
                </div>
                <div className="bar-search">
                    <input type="text"
                        placeholder="cerca qua"
                    />
                </div>
                <div className="btn">
                    <button>Cerca</button>
                </div>
            </div>
        </header>
    )
}

export default MainHeader
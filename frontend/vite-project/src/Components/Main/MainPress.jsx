import './MainPress.css'

function MainPress(){
    return(
        <section className='main-inpress'>
            <div>
                <div className='main-inpress-logo'>
                    <div className='logo-text'>In the press</div>
                    <div><button className='meet-but-join'>View more</button></div>
                </div>
                <div>
                    <div className='inpress-table'>
                        <div><img className='pressimg' src="./press1.jpg" alt="" /></div>
                        <div className='press-view'>Must to read</div>
                        <div className='press-text'>Newsletters template: blog posts, articles, features, sales</div>
                        <div className='nav-link'>
                            <div className='nav-red'></div>
                            <a>READ MORE</a>
                        </div>
                    </div>
                    <div>

                    </div>
                    <div>

                    </div>
                </div>
            </div>
        </section>
    )
}
export default MainPress;
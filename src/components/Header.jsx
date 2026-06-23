import React from 'react'

const header_nav=[
  {
    title:"Intro",
    url:"/"
  },
  {
    title:"Skill",
    url:"/"
  },
  {
    title:"Site",
    url:"/"
  },
  {
    title:"Port",
    url:"/"
  },
  {
    title:"Contact",
    url:"/"
  },
]


const Header = () => {
  return (
    <header id='header'>
      <div className="header_inner">
        <h1 className='logo'>
          <a href="/">portfolio <em>react.js</em></a>
        </h1>
        <nav className='nav show'>
          <ul>
            {header_nav.map((nav,key)=>(
              <li key={key}>
                <a href={nav.url}>{nav.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className='nav_m'>
          <span></span>
        </nav>
      </div>
    </header>
  )
}

export default Header

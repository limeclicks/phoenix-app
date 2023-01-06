import React from "react";
import Nav from "react-bootstrap/Nav";
import Link from "next/link";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import logo from "../../images/logoAudiosocket.svg";
import { useRouter } from "next/router";
import AuthControl from "../Auth/AuthControl";
import { setStatus } from "../../store/authSlice";

function Header() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)

  const playlistRoutes = ["/curatedplaylist", "/myplaylists", "/creatorkit"];
  return (
    <header className='fixed-top'>
      <div className='fixed-container'>
        <Navbar
          collapseOnSelect
          expand='md'
          variant='dark'
          className='custom-nav'>
          <Navbar.Brand>
            <Link href='/'>
              <Image
                src={logo}
                unoptimized={true}
                alt='LOGO'
                className='logo-icon'
              />
            </Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls='responsive-navbar-nav' />
          <Navbar.Collapse id='responsive-navbar-nav'>
            <Nav className='mr-auto'></Nav>
            <Nav>
              <Navbar.Toggle
                aria-controls='responsive-navbar-nav'
                className='closeConditional'
              />
              <Nav.Item>
                <Link href='/search' className="nav-link" >
                  Music
                </Link>
              </Nav.Item>
              <Nav.Item>
                <Link href='/sfx' className="nav-link" >
                  SFX
                </Link>
              </Nav.Item>
              <NavDropdown
                title='Playlists'
                id='collasible-nav-dropdown'
                className={
                  playlistRoutes.some((route) =>
                    router.pathname.toLowerCase().includes(route),
                  )
                    ? "menuDrop active"
                    : "menuDrop"
                }>
                <NavDropdown.Item>
                  <Link href='/playlists/list/all' >
                    <span>Curated Playlists</span>
                  </Link>
                </NavDropdown.Item>
                <NavDropdown.Item>
                  {user ? <Link href='/playlists/list/my' >
                    <span>My Playlists</span>
                  </Link> :
                    <a onClick={() => dispatch(setStatus('in'))} >
                      <span>My Playlists</span>
                    </a>
                  }
                </NavDropdown.Item>
                {/* <NavDropdown.Item href='/playlist/creatorKits'>
                  <span>Creator Kits</span>
                </NavDropdown.Item> */}
                {/* {isLoggedIn &&
                    <NavDropdown.Item href="/playlist/myPlaylists" className={router.pathname.toLowerCase().includes("/myplaylists") && "active"}>
                      <span>My Playlists</span>
                    </NavDropdown.Item>
                  } */}
              </NavDropdown>
              <Nav.Link
                eventKey='4'
                href='/pricing'
                className={`${router.pathname.toLowerCase() === "/pricing" ? " active" : ""
                  }`}>
                Pricing
              </Nav.Link>

              <AuthControl />

            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </div>
    </header>
  );
}

export default Header;

import React, { useState } from "react";
import Nav from "react-bootstrap/Nav";
import Link from "next/link";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Image from "next/image";
import logo from "../../images/logoAudiosocket.svg";
import SignUp from "../../pages/signup";
import { useRouter } from "next/router";

function Header() {
  const router = useRouter();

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
              <Nav.Link href='/search' eventKey='1'>
                Music
              </Nav.Link>
              <Nav.Link eventKey='2' href='/sfx'>
                SFX
              </Nav.Link>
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
                <NavDropdown.Item href='/playlist/curatedPlaylist'>
                  <span>Curated Playlists</span>
                </NavDropdown.Item>
                <NavDropdown.Item href='/playlist/creatorKits'>
                  <span>Creator Kits</span>
                </NavDropdown.Item>
                {/* {isLoggedIn &&
                    <NavDropdown.Item href="/playlist/myPlaylists" className={router.pathname.toLowerCase().includes("/myplaylists") && "active"}>
                      <span>My Playlists</span>
                    </NavDropdown.Item>
                  } */}
              </NavDropdown>
              <Nav.Link
                eventKey='4'
                href='/pricing'
                className={`${
                  router.pathname.toLowerCase() === "/pricing" ? " active" : ""
                }`}>
                Pricing
              </Nav.Link>
              <Nav.Link
                href='/login'
                className={
                  router.pathname.toLowerCase() === "/login" ? "active" : ""
                }>
                Sign in
              </Nav.Link>
              <Nav.Link
                href='/signup'
               
                className={`headerAccount btn btnMainSmall sign-up-btn ${
                  router.pathname.toLowerCase() === "/signup"  && <SignUp />
                }`}>
                Sign up
              </Nav.Link>
              {/* {!isLoggedIn
                ? */}
              <>
                <Nav.Link
                  href='/login'
                  className={
                    router.pathname.toLowerCase() === "/login" ? "active" : ""
                  }>
                  Sign in
                </Nav.Link>
                <Nav.Link
                  href='/signup'
                  className={`headerAccount btn btnMainSmall sign-up-btn ${
                    router.pathname.toLowerCase() === "/signup" ? " active" : ""
                  }`}>
                  Sign up
                </Nav.Link>
              </>
              :
              <NavDropdown
                title='Account'
                className='headerAccount btn btnMainSmall'
                id='collasible-nav-dropdown'>
                <NavDropdown.Item
                  href='/user/edit'
                  className={
                    router.pathname.toLowerCase() === "/user/edit"
                      ? "profile active"
                      : "profile"
                  }>
                  <span>Profile</span>
                </NavDropdown.Item>
                <NavDropdown.Item
                  href='/user/licenses'
                  className={
                    router.pathname.toLowerCase() === "/user/licenses"
                      ? "licenses active"
                      : "licenses"
                  }>
                  <span>Licenses</span>
                </NavDropdown.Item>
                <NavDropdown.Item
                  href='/user/downloads'
                  className={
                    router.pathname.toLowerCase() === "/user/downloads"
                      ? "downloads active"
                      : "downloads"
                  }>
                  <span>Downloads</span>
                </NavDropdown.Item>
                <NavDropdown.Item
                  href='/playlist/myPlaylists'
                  // @ts-ignore
                  className={
                    router.pathname.toLowerCase().includes("/myplaylists") &&
                    "active"
                  }>
                  <span>Playlists</span>
                </NavDropdown.Item>
                <NavDropdown.Item
                  href='/user/favorites'
                  className={
                    router.pathname.toLowerCase() === "/user/favorites"
                      ? "favorites active"
                      : "favorites"
                  }>
                  <span>Favorites</span>
                </NavDropdown.Item>
                <NavDropdown.Item
                  href='/user/following'
                  className={
                    router.pathname.toLowerCase() === "/user/following"
                      ? "following active"
                      : "following"
                  }>
                  <span>Following</span>
                </NavDropdown.Item>
                <NavDropdown.Item
                  href='/login'
                  onClick={() => {
                    // @ts-ignore
                    authActions.userDataStateChanged(null);
                    // @ts-ignore
                    setIsLoggedIn(false);
                    router.push("/login");
                  }}>
                  <span>Sign Out</span>
                </NavDropdown.Item>
              </NavDropdown>
              {/* }

              {isLoggedIn &&  */}
              <Nav.Link
                href='/cart'
                className={`cartItem${
                  router.pathname.toLowerCase() === "/cart" ? " active" : ""
                }`}>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22.994'
                  height='23.024'
                  viewBox='0 0 17.994 17.024'>
                  <g id='icon-cart' transform='translate(0.5 0.5)'>
                    <g
                      id='Group_155'
                      data-name='Group 155'
                      transform='translate(0)'>
                      <g id='shopping-cart-add'>
                        <path
                          id='Oval_67'
                          data-name='Oval 67'
                          d='M255.607,1411.542a1.047,1.047,0,1,0-1.108-1.045A1.078,1.078,0,0,0,255.607,1411.542Z'
                          transform='translate(-250.067 -1397.608)'
                          fill='none'
                          stroke='#fff'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_1172'
                          data-name='Shape 1172'
                          d='M248.5,1392.452h2a.732.732,0,0,1,.72.537l2.822,11.306H257'
                          transform='translate(-248.5 -1392.452)'
                          fill='none'
                          stroke='#fff'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_1173'
                          data-name='Shape 1173'
                          d='M265.656,1401.62l.8-2.251a.663.663,0,0,0-.1-.628.753.753,0,0,0-.6-.289H253.412'
                          transform='translate(-249.783 -1394.272)'
                          fill='none'
                          stroke='#fff'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_1174'
                          data-name='Shape 1174'
                          d='M255.293,1406.452h3.459'
                          transform='translate(-250.274 -1396.698)'
                          fill='none'
                          stroke='#fff'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Oval_68'
                          data-name='Oval 68'
                          d='M265.2,1412.419a3.489,3.489,0,1,0-3.694-3.483A3.594,3.594,0,0,0,265.2,1412.419Z'
                          transform='translate(-251.895 -1396.395)'
                          fill='none'
                          stroke='#fff'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_1175'
                          data-name='Shape 1175'
                          d='M266.5,1408.452v2.787'
                          transform='translate(-253.201 -1397.305)'
                          fill='none'
                          stroke='#fff'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_1176'
                          data-name='Shape 1176'
                          d='M264.5,1410.452h2.955'
                          transform='translate(-252.679 -1397.912)'
                          fill='none'
                          stroke='#fff'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                      </g>
                    </g>
                  </g>
                </svg>
                {/* {cartCount > 0 && <span className="cartBadge">{cartCount}</span>} */}
              </Nav.Link>
              {/* }  */}
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </div>
    </header>
  );
}

export default Header;

import React, { useState } from "react";
import Nav from "react-bootstrap/Nav";
import Link from "next/link";
import Button from "react-bootstrap/Button";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Image from "next/image";
import logo from "../../images/logoAudiosocket.svg";
import { useRouter } from "next/router";
import AuthPopUp from "../Auth/AuthPopUp";
import AuthControl from "../Auth/AuthControl";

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

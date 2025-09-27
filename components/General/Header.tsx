import React, { useEffect } from "react";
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
import { setLoadingStatus } from "../../store/storesSlice";
import { fetchStore } from "../../store/services/stores";
import { InfinitySpin } from "react-loader-spinner";
import { cloneDeep, isEmpty } from "lodash";
import { updateQuery } from "../../store/searchSlice";
import {
  localStoreGet,
  localStoreDelete
} from "../../store/services/baseAxios";

function Header() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { loading, store } = useSelector((state: RootState) => state.stores);
  const { isPortal } = useSelector((state: RootState) => state.stores);
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  useEffect(() => {
    if (!loading && !store) {
      dispatch(setLoadingStatus(true));
      dispatch(fetchStore(window.location.hostname));
    }
  }, []);

  useEffect(() => {
    if (
      user &&
      user.store &&
      !user.store.primary &&
      user.store.name !== 'synchits' &&
      !window.location.hostname.includes("synchits") &&
      window.location.hostname !== user.store.vanityUrl
    ) {
      let url = new URL(window.location.href);
      url.searchParams.forEach((value, key) => {
        url.searchParams.delete(key);
      });
      url.host = user.store.vanityUrl;
      const token = localStoreGet("audioSocketToken") || "";
      url.searchParams.set("fingerPrintForMove", token);
      localStoreDelete("audioSocketToken");
      router.push(url.href);
    }
  }, [user]);

  const RefreshTo = (path) => {
    search.query = [];
    search.sort = { featured: -1, createdAt: -1 };
    dispatch(updateQuery(search));
    // Don't use router.push here for SPA behavior - let Next.js Link handle it
  };

  const handleNavClose = () => {
    if (window.innerWidth < 768) {
      const navbarToggle = document.querySelector(".navbar-toggler") as HTMLElement;
      if (navbarToggle) {
        navbarToggle.click();
      }
    }
  };

  const playlistRoutes = ["/curatedplaylist", "/myplaylists", "/creatorkit"];
  return (
    <header className="fixed-top">
      <div className="fixed-container">
        <Navbar
          collapseOnSelect
          expand="md"
          variant="dark"
          className="custom-nav"
        >
          <Navbar.Brand>
            {loading ? (
              <InfinitySpin
                // @ts-ignore
                height="100"
                width="100"
                color="#C1D72E"
                ariaLabel="audio-loading"
                wrapperStyle={{}}
                wrapperClass="wrapper-class"
                visible={true}
              />
            ) : (
              <>
                {store ? (
                  <Link href="/">
                    <img className="logo-icon" src={store.logo} alt="logo" />
                  </Link>
                ) : (
                  <Link href="/">
                    <Image
                      src={logo}
                      unoptimized={true}
                      alt="LOGO"
                      className="logo-icon"
                    />
                  </Link>
                )}
              </>
            )}
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse
            id="responsive-navbar-nav"
            className="responsive-navbar-nav"
          >
            <Nav className="mr-auto"></Nav>
            <Nav>
              {user === undefined || (user.role !== "artist" && user.role !== "collaborator") ? (
                <>
                  <Navbar.Toggle
                    aria-controls="responsive-navbar-nav"
                    className="closeConditional"
                  />
                  <Nav.Link
                    as={Link}
                    href="/search"
                    eventKey="1"
                    onClick={(e) => {
                      e.preventDefault();
                      RefreshTo("/search");
                      router.push("/search");
                    }}
                    className={`${router.pathname.toLowerCase() === "/search"
                      ? "active"
                      : ""
                      }`}
                  >
                    Music
                  </Nav.Link>
                  <Nav.Link
                    as={Link}
                    href="/sfx"
                    eventKey="2"
                    onClick={(e) => {
                      e.preventDefault();
                      RefreshTo("/sfx");
                      router.push("/sfx");
                    }}
                    className={`${router.pathname.toLowerCase() === "/sfx" ? "active" : ""
                      }`}
                  >
                    SFX
                  </Nav.Link>
                  <NavDropdown
                    title="Playlists"
                    id="collasible-nav-dropdown"
                    className={
                      playlistRoutes.some((route) =>
                        router.pathname.toLowerCase().includes(route)
                      )
                        ? "menuDrop active"
                        : "menuDrop"
                    }
                  >
                    {store &&
                      !store.vanityUrl.includes("watermelon") &&
                      !store.vanityUrl.includes("intunes") &&
                      !store.vanityUrl.includes("stingray") && (
                        <NavDropdown.Item
                          as={Link}
                          href="/playlists/list/all"
                          onClick={() => {
                            RefreshTo("/playlists/list/all");
                            handleNavClose();
                          }}
                        >
                          <span>Curated Playlists</span>
                        </NavDropdown.Item>
                      )}
                    <NavDropdown.Item
                      as={user ? Link : "div"}
                      href={user ? "/playlists/list/my" : undefined}
                      onClick={() => {
                        if (user) {
                          RefreshTo("/playlists/list/my");
                          handleNavClose();
                        } else {
                          dispatch(setStatus("in"));
                        }
                      }}
                      className={`${router.pathname.toLowerCase() === "/playlists/list/my" ? "active" : ""}`}
                    >
                      <span>My Playlists</span>
                    </NavDropdown.Item>

                    {/* <NavDropdown.Item href='/playlist/creatorKits'>
                  <span>Creator Kits</span>
                </NavDropdown.Item>
        {/* {isLoggedIn &&
                    <NavDropdown.Item href="/playlist/myPlaylists" className={router.pathname.toLowerCase().includes("/myplaylists") && "active"}>
                      <span>My Playlists</span>
                    </NavDropdown.Item>
                  } */}
                  </NavDropdown>
                  {store?.primary && (
                    <Nav.Link
                      as={Link}
                      href="/pricing"
                      eventKey="4"
                      onClick={() => {
                        router.push("/pricing", undefined, { shallow: true });
                      }}
                      className={`${router.pathname.toLowerCase() === "/pricing"
                        ? "active"
                        : ""
                        }`}
                    >
                      Pricing
                    </Nav.Link>
                  )}
                </>
              ) : (
                <></>
              )}
              <AuthControl handleNavClose={handleNavClose} />
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </div>
    </header>
  );
}

export default Header;

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useDispatch, useSelector } from "react-redux";
// import { AppDispatch, RootState } from "../../store";
// import logo from "../../images/logoAudiosocket.svg";
// import { useRouter } from "next/router";
// import AuthControl from "../Auth/AuthControl";
// import { setStatus } from "../../store/authSlice";
// import { setLoadingStatus } from "../../store/storesSlice";
// import { fetchStore } from "../../store/services/stores";
// import { InfinitySpin } from "react-loader-spinner";
// import { cloneDeep, isEmpty } from "lodash";
// import { updateQuery } from "../../store/searchSlice";
// import {
//   localStoreGet,
//   localStoreDelete,
// } from "../../store/services/baseAxios";

// function Header() {
//   const router = useRouter();
//   const dispatch = useDispatch<AppDispatch>();
//   const { user } = useSelector((state: RootState) => state.auth);
//   const { loading, store } = useSelector((state: RootState) => state.stores);
//   const { isPortal } = useSelector((state: RootState) => state.stores);
//   let search = cloneDeep(useSelector((state: RootState) => state.search));
//   const [isNavCollapsed, setIsNavCollapsed] = useState(true);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   useEffect(() => {
//     if (!loading && !store) {
//       dispatch(setLoadingStatus(true));
//       dispatch(fetchStore(window.location.hostname));
//     }
//   }, []);

//   useEffect(() => {
//     if (
//       user &&
//       user.store &&
//       !user.store.primary &&
//       user.store.name !== "synchits" &&
//       !window.location.hostname.includes("synchits") &&
//       window.location.hostname !== user.store.vanityUrl
//     ) {
//       let url = new URL(window.location.href);
//       url.searchParams.forEach((value, key) => {
//         url.searchParams.delete(key);
//       });
//       url.host = user.store.vanityUrl;
//       const token = localStoreGet("audioSocketToken") || "";
//       url.searchParams.set("fingerPrintForMove", token);
//       localStoreDelete("audioSocketToken");
//       router.push(url.href);
//     }
//   }, [user]);

//   const RefreshTo = (path) => {
//     search.query = [];
//     search.sort = { featured: -1, createdAt: -1 };
//     dispatch(updateQuery(search));
//     // Don't use router.push here for SPA behavior - let Next.js Link handle it
//   };

//   const handleNavClose = () => {
//     if (window.innerWidth < 768) {
//       setIsNavCollapsed(true);
//     }
//   };

//   // const handleToggle = () => {
//   //   setIsNavCollapsed(!isNavCollapsed);
//   // };

//   const handleToggle = () => {
//     const newState = !isNavCollapsed;
//     setIsNavCollapsed(newState);

//     // Prevent body scroll when menu is open
//     if (newState) {
//       document.body.classList.remove("nav-open");
//     } else {
//       document.body.classList.add("nav-open");
//     }
//   };

//   // Clean up on unmount or route change
//   useEffect(() => {
//     return () => {
//       document.body.classList.remove("nav-open");
//     };
//   }, []);

//   // Close menu on route change
//   useEffect(() => {
//     setIsNavCollapsed(true);
//     document.body.classList.remove("nav-open");
//   }, [router.pathname]);

//   const playlistRoutes = ["/curatedplaylist", "/myplaylists", "/creatorkit"];
//   return (
//     <header className="fixed-top">
//       <div className="fixed-container">
//         <nav className="custom-nav">
//           <div className="navbar-brand">
//             {loading ? (
//               <InfinitySpin
//                 // @ts-ignore
//                 height="100"
//                 width="100"
//                 color="#C1D72E"
//                 ariaLabel="audio-loading"
//                 wrapperStyle={{}}
//                 wrapperClass="wrapper-class"
//                 visible={true}
//               />
//             ) : (
//               <>
//                 {store ? (
//                   <Link href="/">
//                     <img className="logo-icon" src={store.logo} alt="logo" />
//                   </Link>
//                 ) : (
//                   <Link href="/">
//                     <Image
//                       src={logo}
//                       unoptimized={true}
//                       alt="LOGO"
//                       className="logo-icon"
//                     />
//                   </Link>
//                 )}
//               </>
//             )}
//           </div>

//           <button
//             className="navbar-toggler"
//             type="button"
//             aria-controls="responsive-navbar-nav"
//             aria-expanded={!isNavCollapsed}
//             aria-label="Toggle navigation"
//             onClick={handleToggle}
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>
//           <div
//             id="responsive-navbar-nav"
//             className={`responsive-navbar-nav navbar-collapse ${
//               !isNavCollapsed ? "show" : ""
//             }`}
//           >
//             <div className="mr-auto"></div>
//             <div
//               className="nav"
//               // style={{ background: "red" }}
//             >
//               {user === undefined ||
//               (user.role !== "artist" && user.role !== "collaborator") ? (
//                 <>
//                   <button
//                     className="navbar-toggler closeConditional"
//                     type="button"
//                     aria-controls="responsive-navbar-nav"
//                     aria-label="Toggle navigation"
//                     onClick={handleToggle}
//                   >
//                     <span className="navbar-toggler-icon"></span>
//                   </button>
//                   <Link
//                     href="/search"
//                     onClick={(e) => {
//                       e.preventDefault();
//                       RefreshTo("/search");
//                       router.push("/search");
//                     }}
//                     className={`nav-link ${
//                       router.pathname.toLowerCase() === "/search"
//                         ? "active"
//                         : ""
//                     }`}
//                   >
//                     Music
//                   </Link>
//                   <Link
//                     href="/sfx"
//                     onClick={(e) => {
//                       e.preventDefault();
//                       RefreshTo("/sfx");
//                       router.push("/sfx");
//                     }}
//                     className={`nav-link ${
//                       router.pathname.toLowerCase() === "/sfx" ? "active" : ""
//                     }`}
//                   >
//                     SFX
//                   </Link>
//                   <div
//                     className={
//                       playlistRoutes.some((route) =>
//                         router.pathname.toLowerCase().includes(route)
//                       )
//                         ? "menuDrop "
//                         : "menuDrop nav-dropdown"
//                     }
//                     // onMouseEnter={() => setIsDropdownOpen(true)}
//                     // onMouseLeave={() => setIsDropdownOpen(false)}
//                   >
//                     <button
//                       className="nav-link dropdown-toggle"
//                       type="button"
//                       id="collasible-nav-dropdown"
//                       aria-expanded={isDropdownOpen}
//                       onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                     >
//                       Playlists
//                     </button>
//                     <div
//                       className={`dropdown-menu ${
//                         isDropdownOpen ? "show" : ""
//                       }`}
//                     >
//                       {store &&
//                         !store.vanityUrl.includes("watermelon") &&
//                         !store.vanityUrl.includes("intunes") &&
//                         !store.vanityUrl.includes("stingray") && (
//                           <Link
//                             href="/playlists/list/all"
//                             className="dropdown-item"
//                             onClick={() => {
//                               RefreshTo("/playlists/list/all");
//                               handleNavClose();
//                               setIsDropdownOpen(false);
//                             }}
//                           >
//                             <span>Curated Playlists</span>
//                           </Link>
//                         )}
//                       {user ? (
//                         <Link
//                           href="/playlists/list/my"
//                           className={`dropdown-item ${
//                             router.pathname.toLowerCase() ===
//                             "/playlists/list/my"
//                               ? "active"
//                               : ""
//                           }`}
//                           onClick={() => {
//                             RefreshTo("/playlists/list/my");
//                             handleNavClose();
//                             setIsDropdownOpen(false);
//                           }}
//                         >
//                           <span>My Playlists</span>
//                         </Link>
//                       ) : (
//                         <div
//                           className={`dropdown-item ${
//                             router.pathname.toLowerCase() ===
//                             "/playlists/list/my"
//                               ? "active"
//                               : ""
//                           }`}
//                           onClick={() => {
//                             dispatch(setStatus("in"));
//                           }}
//                         >
//                           <span>My Playlists</span>
//                         </div>
//                       )}

//                       {/* <div className="dropdown-item" href='/playlist/creatorKits'>
//                         <span>Creator Kits</span>
//                       </div>
//                       {/* {isLoggedIn &&
//                         <div className="dropdown-item" href="/playlist/myPlaylists" className={router.pathname.toLowerCase().includes("/myplaylists") && "active"}>
//                           <span>My Playlists</span>
//                         </div>
//                       } */}
//                     </div>
//                   </div>
//                   {/* {store?.primary && ( */}
//                   <Link
//                     href="/pricing"
//                     onClick={() => {
//                       router.push("/pricing", undefined, { shallow: true });
//                     }}
//                     className={`nav-link ${
//                       router.pathname.toLowerCase() === "/pricing"
//                         ? "active"
//                         : ""
//                     }`}
//                   >
//                     Pricing
//                   </Link>
//                   {/* )} */}
//                 </>
//               ) : (
//                 <></>
//               )}
//               <AuthControl handleNavClose={handleNavClose} />
//             </div>
//           </div>
//         </nav>
//       </div>
//     </header>
//   );
// }

// export default Header;

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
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
  localStoreDelete,
} from "../../store/services/baseAxios";

function Header() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { loading, store } = useSelector((state: RootState) => state.stores);
  const { isPortal } = useSelector((state: RootState) => state.stores);
  let search = cloneDeep(useSelector((state: RootState) => state.search));
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Ref for dropdown to detect outside clicks
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading && !store) {
      dispatch(setLoadingStatus(true));
      dispatch(fetchStore(window.location.hostname));
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setIsDropdownOpen(false);
  }, [router.pathname]);

  useEffect(() => {
    if (
      user &&
      user.store &&
      !user.store.primary &&
      user.store.name !== "synchits" &&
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

  const RefreshTo = (path: string) => {
    search.query = [];
    search.sort = { featured: -1, createdAt: -1 };
    dispatch(updateQuery(search));
  };

  const handleNavClose = () => {
    if (window.innerWidth < 768) {
      setIsNavCollapsed(true);
    }
  };

  const handleToggle = () => {
    const newState = !isNavCollapsed;
    setIsNavCollapsed(newState);

    if (newState) {
      document.body.classList.remove("nav-open");
    } else {
      document.body.classList.add("nav-open");
    }
  };

  // Handle dropdown toggle
  const handleDropdownToggle = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      document.body.classList.remove("nav-open");
    };
  }, []);

  useEffect(() => {
    setIsNavCollapsed(true);
    document.body.classList.remove("nav-open");
  }, [router.pathname]);

  const playlistRoutes = [
    "/curatedplaylist",
    "/myplaylists",
    "/creatorkit",
    "/playlists",
  ];

  const isPlaylistActive = playlistRoutes.some((route) =>
    router.pathname.toLowerCase().includes(route)
  );

  return (
    <header className="fixed-top">
      <div className="fixed-container">
        <nav className="custom-nav">
          <div className="navbar-brand">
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
          </div>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="responsive-navbar-nav"
            aria-expanded={!isNavCollapsed}
            aria-label="Toggle navigation"
            onClick={handleToggle}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            id="responsive-navbar-nav"
            className={`responsive-navbar-nav navbar-collapse ${
              !isNavCollapsed ? "show" : ""
            }`}
          >
            <div className="mr-auto"></div>
            <div className="nav">
              {user === undefined ||
              (user.role !== "artist" && user.role !== "collaborator") ? (
                <>
                  <button
                    className="navbar-toggler closeConditional"
                    type="button"
                    aria-controls="responsive-navbar-nav"
                    aria-label="Toggle navigation"
                    onClick={handleToggle}
                  >
                    <span className="navbar-toggler-icon"></span>
                  </button>

                  <Link
                    href="/search"
                    onClick={(e) => {
                      e.preventDefault();
                      RefreshTo("/search");
                      router.push("/search");
                    }}
                    className={`nav-link ${
                      router.pathname.toLowerCase() === "/search"
                        ? "active"
                        : ""
                    }`}
                  >
                    Music
                  </Link>

                  <Link
                    href="/sfx"
                    onClick={(e) => {
                      e.preventDefault();
                      RefreshTo("/sfx");
                      router.push("/sfx");
                    }}
                    className={`nav-link ${
                      router.pathname.toLowerCase() === "/sfx" ? "active" : ""
                    }`}
                  >
                    SFX
                  </Link>

                  {/* Playlist Dropdown */}
                  <div
                    ref={dropdownRef}
                    className={`menuDrop ${isPlaylistActive ? "active" : ""} ${
                      isDropdownOpen ? "show" : ""
                    }`}
                  >
                    <button
                      className={`nav-link dropdown-toggle ${
                        isPlaylistActive ? "active" : ""
                      }`}
                      type="button"
                      id="collasible-nav-dropdown"
                      aria-expanded={isDropdownOpen}
                      onClick={handleDropdownToggle}
                    >
                      Playlists
                    </button>

                    <div
                      className={`dropdown-menu ${
                        isDropdownOpen ? "show" : ""
                      }`}
                    >
                      {store &&
                        !store.vanityUrl.includes("watermelon") &&
                        !store.vanityUrl.includes("intunes") &&
                        !store.vanityUrl.includes("stingray") && (
                          <Link
                            href="/playlists/list/all"
                            className="dropdown-item"
                            onClick={() => {
                              RefreshTo("/playlists/list/all");
                              handleNavClose();
                              setIsDropdownOpen(false);
                            }}
                          >
                            <span>Curated Playlists</span>
                          </Link>
                        )}
                      {user ? (
                        <Link
                          href="/playlists/list/my"
                          className={`dropdown-item ${
                            router.pathname.toLowerCase() ===
                            "/playlists/list/my"
                              ? "active"
                              : ""
                          }`}
                          onClick={() => {
                            RefreshTo("/playlists/list/my");
                            handleNavClose();
                            setIsDropdownOpen(false);
                          }}
                        >
                          <span>My Playlists</span>
                        </Link>
                      ) : (
                        <div
                          className="dropdown-item"
                          onClick={() => {
                            dispatch(setStatus("in"));
                            setIsDropdownOpen(false);
                          }}
                        >
                          <span>My Playlists</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <Link
                    href="/pricing"
                    onClick={() => {
                      router.push("/pricing", undefined, { shallow: true });
                    }}
                    className={`nav-link ${
                      router.pathname.toLowerCase() === "/pricing"
                        ? "active"
                        : ""
                    }`}
                  >
                    Pricing
                  </Link>
                </>
              ) : (
                <></>
              )}
              <AuthControl handleNavClose={handleNavClose} />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;

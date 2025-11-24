// @ts-nocheck
import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { filter, isEmpty } from "lodash";
import { Form, Input, Select, Radio } from "antd";
import Image, { StaticImageData } from "next/image";
import disnep from "../images/brands/disney.svg";
import hbo from "../images/brands/hbo.svg";
import espn from "../images/brands/espn.svg";
import netflix from "../images/brands/netflix.svg";
import cocacola from "../images/brands/coca-cola.svg";
import Slider, { CustomArrowProps } from "react-slick";
import slick001 from "../images/slick001.png";
import slick002 from "../images/slick002.png";
import slick003 from "../images/slick003.png";
import slick004 from "../images/slick004.png";
import slick005 from "../images/slick005.png";
import slick006 from "../images/slick006.png";
import slick007 from "../images/slick007.png";
import slick008 from "../images/slick008.png";
import slick009 from "../images/slick009.png";
import slick010 from "../images/slick010.png";
import slick011 from "../images/slick011.png";
import slick012 from "../images/slick012.png";
import slick013 from "../images/slick013.png";
import slick014 from "../images/slick014.png";
import curveGrey from "../images/top-curve-brown.png";
import trending from "../images/trending.jpg";
import artist from "../images/artist.jpeg";
import arrowsSlide from "../images/arrows-slide.png";
import Carousel from "@itseasy21/react-elastic-carousel";
import "react-multi-carousel/lib/styles.css";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { useRouter } from "next/router";
import { useEffect, useState, useRef, SetStateAction } from "react";
import { curated } from "../store/services/playlist";
import LinkSearch from "../components/Search/LinkSearch";
import Plans from "../components/Pricing/Plans";
import Solutions from "../components/Solutions/Solutions";

import LogIn from "../components/Artists/login";
const images = [
  slick001,
  slick002,
  slick003,
  slick004,
  slick005,
  slick006,
  slick007,
  slick008,
  slick009,
  slick010,
  slick011,
  slick012,
  slick013,
  slick014,
];

function toggleClass(e: {
  clientX: any;
  clientY: any;
  currentTarget: {
    classList: { add: (arg0: string) => void };
    nextElementSibling: { children: { clientHeight: number }[] };
    parentElement: {
      parentElemstyle: { height: string };
      parentElement: { style: { minHeight: string } };
    };
  };
}) {
  var x = e.clientX;
  var y = e.clientY;
  var result = 690 - y;
  document.querySelectorAll(".tab").forEach((element) => {
    element.classList.remove("tabSelected");
  });

  e.currentTarget.classList.add("tabSelected");
  let tabSelectedHeight = (
    e.currentTarget.nextElementSibling.children[0].clientHeight + 80
  ).toString();
  tabSelectedHeight =
    parseInt(tabSelectedHeight) <= 697 ? "auto" : tabSelectedHeight;
  let height = tabSelectedHeight == "auto" ? "auto" : tabSelectedHeight + "px";
  e.currentTarget.parentElement.parentElement.style.height = height;
  e.currentTarget.parentElement.parentElement.style.minHeight = height;
}
const Home: NextPage = () => {
  const router = useRouter();
  const { playlists } = useSelector((state: RootState) => state.playList);
  const { isPortal, isSyncHit, store } = useSelector(
    (state: RootState) => state.stores
  );
  const dispatch = useDispatch<AppDispatch>();

  let genresArray = [
    { id: 1, value: "Cinematic" },
    { id: 3, value: "Electronic" },
    { id: 4, value: "Hip Hop" },
    { id: 5, value: "Pop" },
    { id: 6, value: "Rock" },
  ];
  let vocalsArray = [
    { id: 1, value: "Female" },
    { id: 2, value: "Male" },
    { id: 3, value: "No Vocals" },
  ];

  const [step1, setStep1] = useState("");
  const [step2, setStep2] = useState("");
  const [step3, setStep3] = useState("");
  const [imageIndex, setImageIndex] = useState(0);
  const [videoPlay, setVideoPlay] = useState(false);
  const [genre, setGenre] = useState("");
  const [vocal, setVocal] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(curated());
  }, []);

  function togglePlay(e: {
    target: {
      nextSibling: { style: { zIndex: number }; play: () => void };
      style: { zIndex: number };
    };
  }) {
    if (!videoPlay) {
      e.target.nextSibling.style.zIndex = 1000;
      e.target.nextSibling.play();
      setVideoPlay(true);
    } else {
      e.target.style.zIndex = -1;
      setVideoPlay(false);
    }
  }

  const NextArrow = ({ onClick }: CustomArrowProps): JSX.Element => {
    return (
      <div className="arrow next" onClick={onClick}>
        {/* <FaArrowRight /> */}
      </div>
    );
  };

  const PrevArrow = ({ onClick }: CustomArrowProps): JSX.Element => {
    return (
      <div className="arrow prev" onClick={onClick}>
        {/* <FaArrowLeft /> */}
      </div>
    );
  };

  const settings2 = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "160px",
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          centerMode: false,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 550,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0px",
          arrows: true,
          nextArrow: <NextArrow />,
          prevArrow: <PrevArrow />,
        },
      },
    ],
    beforeChange: (current: any, next: SetStateAction<number>) =>
      setImageIndex(next),
  };

  var settings = {
    // infinite: true,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    centerPadding: "0",
    centerMode: true,

    responsive: [
      { breakpoint: 550, settings: { slidesToShow: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 1200, settings: { slidesToShow: 3, slidesToScroll: 2 } },
    ],
  };
  var settings3 = {
    speed: 500,
    slidesToShow: 4,
    dots: true,
    slidesToScroll: 1,
    centerPadding: "0",
    centerMode: true,
    responsive: [
      { breakpoint: 476, settings: { slidesToShow: 2 } },
      { breakpoint: 550, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 1200, settings: { slidesToShow: 3, slidesToScroll: 2 } },
    ],
  };

  const handleSearchCatalog = async () => {
    setLoading(true);
    router.push("/search");
  };
  const handleSearchPlaylists = async () => {
    setLoading(true);
    router.push("/playlists/list/all");
  };
  const handleCreatorKits = async () => {
    setLoading(true);
    router.push("/playlist/creatorKits");
  };
  const [open, setOpen] = useState(false);

  const breakPoints = [
    { width: 1, itemsToShow: 1 },
    { width: 550, itemsToShow: 2 },
    { width: 768, itemsToShow: 4 },
    { width: 1200, itemsToShow: 5 },
  ];

  const handleGenreChange = async (e) => {
    setGenre(e.target.value);
  };

  const handleVocalsChange = async (e) => {
    setVocal(e.target.value);
  };

  const carouselRef = useRef(null);
  const onNextStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo(0);
    }
  };
  const onPrevStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo(playlists.length);
    }
  };

  if (isPortal) {
    return <LogIn />;
  }

  return (
    <>
      <Head>
        <title>Find & License Remarkable Music | Audiosocket</title>
        <meta
          name="description"
          content="Audiosocket makes finding and licensing great music simple. Built for creators, trusted by the world's biggest brands and top Hollywood studios."
        />
        <meta
          name="keywords"
          content="music licensing, music for videos, independent artists, sync licensing, royalty-free music, ad music, film music, production music, music for content creators"
        />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />

        <link
          rel="stylesheet"
          type="text/css"
          href="//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css"
        />

        <link
          rel="stylesheet"
          type="text/css"
          href="//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css"
        />
      </Head>

      <section className={`heroSection ${isSyncHit && "syncHits"}`}>
        <div className="heroContent">
          <div className="fixed-container">
            <h1>
              {isSyncHit
                ? "High-Quality Music and Sound Effects for Creators"
                : "Your Story. Their Sound. A Perfect Match."}{" "}
            </h1>
            <p>
              {isSyncHit
                ? "Every creator deserves a sound that fits their vision. SyncHits delivers a curated collection of music and sound effects designed to elevate your content—whether you’re making videos, podcasts, ads, or social media. Enjoy fast, focused music licensing made for creators like you."
                : "Every creator deserves a soundtrack that amplifies their vision. At Audiosocket, we connect creators with world-class artists and bands to deliver powerful music that leaves a lasting impression. Your musical journey awaits."}
            </p>
            <div>
              <LinkSearch
                placeholder={
                  isSyncHit
                    ? "Enter a keyword to seach..."
                    : "Enter a keyword, YouTube link, or Spotify song link…"
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section className="moodSlider">
        <div className="fixed-container">
          <div className="brandsStrip">
            {/* <h2>Built for creators, trusted by world-class brands.</h2> */}
            {/* <Image src={canva} alt="Canva" className="heroBrand" /> */}
            <Image src={disnep} alt="Disnep" className="heroBrand" />
            <Image src={hbo} alt="HBO" className="heroBrand" />
            <Image src={espn} alt="HBO" className="heroBrand" />
            <Image src={netflix} alt="NETFLIX" className="heroBrand" />
            <Image src={cocacola} alt="Cocacola" className="heroBrand" />
          </div>

          <div className="testimonialContainer">
            <div className="moodContent">
              <div className="moodText">
                <h2>Curated Playlists</h2>4
                {isSyncHit ? (
                  <p>
                    Explore our most popular playlists to find ready-to-use
                    tracks for every mood, moment, and media type.
                  </p>
                ) : (
                  <p>
                    Browse our most popular playlists to discover exclusive
                    tracks for any vibe.
                  </p>
                )}
              </div>
              <div className="moodFilters hideOntablet">
                {/* <Link legacyBehavior href="/playlist/creatorKits">
                  <a className="btn btnMainOutline">Creator Kits</a>
                </Link> */}
                <Link
                  href="/playlists/list/mood"
                  className="btn btnMainOutline"
                >
                  Moods
                </Link>
                <Link
                  href="/playlists/list/genres"
                  className="btn btnMainOutline"
                >
                  Genres
                </Link>
                <Link
                  href="/playlists/list/themes"
                  className="btn btnMainOutline"
                >
                  Themes
                </Link>
              </div>
              <div className="MoodFilterDropdown ShowOntablet">
                <div className="roundedForm">
                  <select
                    aria-label="Default select example"
                    className="form-control circularInput"
                    onChange={(event) => {
                      if (!isEmpty(event.target.value)) {
                        router.push(
                          `/playlists/list/${event.target.value}`,
                          undefined,
                          {
                            shallow: true,
                          }
                        );
                      }
                    }}
                  >
                    {/* <option>Creator Kits</option> */}
                    <option value="">Select...</option>
                    <option value="mood">Moods</option>
                    <option value="genre">Genres</option>
                    <option value="theme">Themes</option>
                  </select>
                  <div className="circularBtn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13.328"
                      height="16.414"
                      viewBox="0 0 13.328 16.414"
                    >
                      <g id="icon-arrow-down" transform="translate(1.414 1)">
                        <path
                          id="Shape_1938"
                          data-name="Shape 1938"
                          d="M334.432,2393.5v14"
                          transform="translate(-329.182 -2393.497)"
                          fill="none"
                          stroke="#313438"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                        <path
                          id="Shape_1939"
                          data-name="Shape 1939"
                          d="M337.432,2402.5l-5.25-5.25"
                          transform="translate(-332.182 -2388.497)"
                          fill="none"
                          stroke="#313438"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                        <path
                          id="Shape_1940"
                          data-name="Shape 1940"
                          d="M334.432,2402.5l5.25-5.25"
                          transform="translate(-329.182 -2388.497)"
                          fill="none"
                          stroke="#313438"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <Carousel
              breakPoints={breakPoints}
              enableAutoPlay
              autoPlaySpeed={3000}
              itemsToShow={4}
              renderPagination={() => <></>}
              ref={carouselRef}
              onPrevStart={onPrevStart}
              onNextStart={onNextStart}
              // disableArrowsOnEnd={false}
            >
              {filter(playlists, (playlist) => {
                return playlist.showOnHomePage;
              }).map((playlist) => {
                return (
                  <Link
                    href={`/playlist/music/${playlist._id}`}
                    key={`featured-${playlist._id}`}
                  >
                    <div className="moodSlide">
                      <div>
                        <img
                          src={playlist.thumbnail}
                          alt={playlist.title}
                          style={{
                            height: "275px",
                            maxWidth: "100%",
                            objectFit: "cover",
                            maxHeight: "100%",
                          }}
                        />
                      </div>
                      <span className="moodOverlayText">{playlist.title}</span>
                    </div>
                  </Link>
                );
              })}
            </Carousel>
          </div>
          <div className="ViewPlaylist">
            <Link href="/playlists/list/all" className="btn btnMainLarge">
              View All Playlists
            </Link>
          </div>
        </div>
      </section>

      {/* /***************** TRENDING & VIRAL SCSS CODE *********************/}

      {/* <section className="trendingSection">
        <div className="curveUp">
          <Image src={curveGrey} alt="curve-brown" />
        </div>
        <div className="fixed-container">
          <div className="trending-row">
            <div className="trending-col col-one">
              <div className="textContent">
                <h1>
                  {isSyncHit
                    ? "On-Trend Sounds, Zero Hassle."
                    : "Viral sounds, at the ready."}
                </h1>
                <span></span>
                {isSyncHit ? (
                  <p>
                    Our artists have millions of streams across TikTok, Spotify,
                    and YouTube. The SyncHits catalog is packed with catchy
                    hooks, emotional builds, and viral energy—no generic stock
                    music here. Everything is cleared, curated, and
                    creator-ready.
                  </p>
                ) : (
                  <p>
                    Our artists boast millions of streams across TikTok,
                    Spotify, and YouTube, capturing the pulse of today&#39;s
                    trends. This isn&#39;t stock music—our catalog is an emotive
                    mix of expertly-curated songs that span 250 genres designed
                    to elevate your creative vision.
                  </p>
                )}

                <Link
                  href="/playlist/all/64e644b7bc4be85e8b483f8f"
                  className="btn"
                >
                  Listen to &#34;Trending & Viral&#34;
                </Link>
              </div>
            </div>
            <div className="trending-col col-two">
              <div className="trendingImg">
                <Image src={trending} alt="trending" />
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="trendingSection">
        <div className="curveUp">
          <Image src={curveGrey} alt="curve-brown" />
        </div>
        <div className="fixed-container">
          <div className="trending-row">
            <div className="trending-col col-one">
              <div className="textContent">
                <h1>
                  {isSyncHit
                    ? "On-Trend Sounds, Zero Hassle."
                    : "Viral sounds, at the ready."}
                </h1>
                <span></span>
                {isSyncHit ? (
                  <p>
                    Our artists have millions of streams across TikTok, Spotify,
                    and YouTube. The SyncHits catalog is packed with catchy
                    hooks, emotional builds, and viral energy—no generic stock
                    music here. Everything is cleared, curated, and
                    creator-ready.
                  </p>
                ) : (
                  <p>
                    Our artists boast millions of streams across TikTok,
                    Spotify, and YouTube, capturing the pulse of today&#39;s
                    trends. This isn&#39;t stock music—our catalog is an emotive
                    mix of expertly-curated songs that span 250 genres designed
                    to elevate your creative vision.
                  </p>
                )}

                <Link
                  href="/playlist/all/64e644b7bc4be85e8b483f8f"
                  className="btn"
                >
                  Listen to &#34;Trending & Viral&#34;
                </Link>
              </div>
            </div>
            <div className="trending-col col-two">
              <div className="trendingImg">
                <Image src={trending} alt="trending" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* /***************** ARTIST HEARTBEAT CSCC CODE *********************/}

      <section className="featureArtistSection">
        <div className="featureArtistContainer">
          <div className="featureArtistRow">
            <div className="featureArtistCol imgCol">
              <div className="imgDiv">
                <Image src={artist} alt="artist" className="imgArtistMob" />
                <div className="artists-area">
                  <Image src={arrowsSlide} alt="arrows" className="imgArrows" />
                </div>
              </div>
            </div>
            <div className="featureArtistCol textCol">
              <div className="textContent">
                <h1>
                  {isSyncHit
                    ? "Creators First. Always."
                    : "Artists are the heartbeat of Audiosocket."}
                </h1>
                <span className="blueBar"></span>
                {isSyncHit ? (
                  <p>
                    SyncHits was made for today's creators—YouTubers,
                    podcasters, streamers, and storytellers who need music that
                    connects. Your content deserves more than background noise.
                    It deserves sound that enhances, elevates, and inspires.
                  </p>
                ) : (
                  <p>
                    Every strum, beat, rhyme, and melody is our lifeblood,
                    igniting creativity and connection. Join us in celebrating
                    and supporting the diverse voices behind the sounds.
                  </p>
                )}
                <Link href="/search" className="btn">
                  Start Your Search
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!store?.internal && (
        <>
          <section className="howToUse">
            <div className="fixed-container">
              <h2>Learn how to use our search tools to find tracks quickly.</h2>
              <div className="tabsContainer">
                <div className="tabs">
                  <div
                    className="tab rounded-top-left tabSelected"
                    onClick={toggleClass}
                  >
                    <div className="tabImg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="37.035"
                        height="38.927"
                        viewBox="0 0 37.035 38.927"
                      >
                        <g
                          id="Group_212"
                          data-name="Group 212"
                          transform="translate(1.035 1)"
                        >
                          <g id="filter-text">
                            <path
                              id="Shape_1080"
                              data-name="Shape 1080"
                              d="M525.059,2008.776a1.594,1.594,0,0,0-1.2-2.645H503.793a1.593,1.593,0,0,0-1.2,2.645l8.844,10.1v8.972a1.593,1.593,0,0,0,2.478,1.326l1.593-1.063a1.593,1.593,0,0,0,.709-1.326v-7.909Z"
                              transform="translate(-502.2 -2006.131)"
                              fill="none"
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_1081"
                              data-name="Shape 1081"
                              d="M533.8,2034.131h6.373"
                              transform="translate(-508.36 -2011.654)"
                              fill="none"
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_1082"
                              data-name="Shape 1082"
                              d="M529.8,2040.131h9.56"
                              transform="translate(-507.546 -2012.837)"
                              fill="none"
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_1083"
                              data-name="Shape 1083"
                              d="M529.8,2046.131h9.56"
                              transform="translate(-507.546 -2013.984)"
                              fill="none"
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_1084"
                              data-name="Shape 1084"
                              d="M525.8,2029.724a1.593,1.593,0,0,1,1.593-1.593H540.14a1.593,1.593,0,0,1,1.593,1.593v15.933a1.593,1.593,0,0,1-1.593,1.593H527.393a1.593,1.593,0,0,1-1.593-1.593Z"
                              transform="translate(-506.733 -2010.324)"
                              fill="none"
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                          </g>
                        </g>
                      </svg>
                    </div>
                    <div className="tabHeading">
                      <h3>Filters &amp; keywords.</h3>
                      <p>Genre, Mood, BPM, Vocals, Themes, Instruments.</p>
                    </div>
                  </div>
                  <div className="tabsContent">
                    <div className="tabsInnerContent">
                      <div className="searchvideoSection">
                        <p>Watch the filters &amp; keywords guide</p>
                        <div className="videoContainer" onClick={togglePlay}>
                          <span></span>
                          <video poster="./searchFilters.png" controls>
                            <source
                              src="./searchFilters.mp4"
                              type="video/mp4"
                            />
                          </video>
                        </div>
                        <div
                          className="catalogBtn-block"
                          onClick={handleSearchCatalog}
                        >
                          <button className="btn btnMainLarge btn-green">
                            Search the catalog
                          </button>
                        </div>
                      </div>
                      <div className="outOfScenario">
                        <h5>Try out this scenario.</h5>
                        <p>
                          You’re looking for an electronic track with male
                          vocals for your video. Something that fans of David
                          Guetta would love.
                        </p>
                      </div>
                      <div className="stepsWrapper">
                        <div className="stepSection">
                          <h5>Step 1 :</h5>

                          <p className="stepsLabel">
                            Select Genre : <span>{genre}</span>
                          </p>
                        </div>
                        <div className="stepContent selectOption">
                          <div className="roundedForm">
                            <select
                              aria-label="Default select example"
                              className="form-control circularInput"
                              onChange={handleGenreChange}
                              placeholder="Select Genre"
                            >
                              <option key="selectGenre" value="">
                                {" "}
                                Select Genre
                              </option>
                              {genresArray.map((filter) => (
                                <option key={filter.id} value={filter.value}>
                                  {filter.value}
                                </option>
                              ))}
                            </select>

                            <div className="circularBtn">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13.328"
                                height="16.414"
                                viewBox="0 0 13.328 16.414"
                              >
                                <g
                                  id="icon-arrow-down"
                                  transform="translate(1.414 1)"
                                >
                                  <path
                                    id="Shape_1938"
                                    data-name="Shape 1938"
                                    d="M334.432,2393.5v14"
                                    transform="translate(-329.182 -2393.497)"
                                    fill="none"
                                    stroke="#313438"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                  />
                                  <path
                                    id="Shape_1939"
                                    data-name="Shape 1939"
                                    d="M337.432,2402.5l-5.25-5.25"
                                    transform="translate(-332.182 -2388.497)"
                                    fill="none"
                                    stroke="#313438"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                  />
                                  <path
                                    id="Shape_1940"
                                    data-name="Shape 1940"
                                    d="M334.432,2402.5l5.25-5.25"
                                    transform="translate(-329.182 -2388.497)"
                                    fill="none"
                                    stroke="#313438"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                  />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="stepsWrapper">
                        <div className="stepSection">
                          <h5>Step 2 :</h5>

                          <p className="stepsLabel">
                            Select Vocals : <span>{vocal}</span>
                          </p>
                        </div>
                        {/* <div className="stepContent">
                          <Radio.Group
                            className="newThemeRadio"
                            onChange={handleVocalsChange}
                          >
                            {vocalsArray.map((filter) => (
                              <Radio key={filter.id} value={filter.value}>
                                {filter.value}
                              </Radio>
                            ))}
                          </Radio.Group>
                        </div> */}

                        <div className="stepContent">
                          <div className="newThemeRadio customRadioGroup">
                            {vocalsArray.map((filter) => (
                              <label
                                key={filter.id}
                                className="customRadioLabel "
                              >
                                <input
                                  type="radio"
                                  name="vocals"
                                  value={filter.value}
                                  onChange={handleVocalsChange}
                                  className="customRadioInput"
                                />
                                <span className="customRadioBox"></span>
                                <span className="customRadioText">
                                  {filter.value}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="stepsWrapper">
                        <div className="stepSection">
                          <h5>Step 3 :</h5>

                          <p className="stepsLabel">
                            Add “David Guetta”” in keyword search.
                          </p>
                        </div>
                        <div className="stepContent">
                          <div
                            className="roundedForm"
                            style={{ minWidth: 300 }}
                          >
                            <LinkSearch
                              placeholder="David Guetta"
                              filtersAndKeyswords={true}
                              vocal={vocal}
                              genre={genre}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tabs">
                  <div className="tab" onClick={toggleClass}>
                    <div className="tabImg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="37"
                        height="37"
                        viewBox="0 0 37 37"
                      >
                        <g
                          id="Icon_-_Playlist"
                          data-name="Icon - Playlist"
                          transform="translate(1 1)"
                        >
                          <g id="Group_166" data-name="Group 166">
                            <g id="playlist-album">
                              <path
                                id="Rectangle-path_80"
                                data-name="Rectangle-path 80"
                                d="M231.5,1913.132a1.518,1.518,0,0,1,1.518-1.518h27.325a1.518,1.518,0,0,1,1.518,1.518v27.325a1.519,1.519,0,0,1-1.518,1.518H233.022a1.518,1.518,0,0,1-1.518-1.518Z"
                                transform="translate(-231.504 -1911.614)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                              />
                              <path
                                id="Shape_1151"
                                data-name="Shape 1151"
                                d="M237.5,1946.457a1.518,1.518,0,0,0,1.518,1.518h27.325a1.519,1.519,0,0,0,1.518-1.518v-27.325a1.518,1.518,0,0,0-1.518-1.518"
                                transform="translate(-232.865 -1912.975)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                              />
                              <path
                                id="Oval_190"
                                data-name="Oval 190"
                                d="M255.823,1938.253a2.319,2.319,0,1,0-2.319-2.319A2.32,2.32,0,0,0,255.823,1938.253Z"
                                transform="translate(-236.805 -1916.915)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                              />
                              <path
                                id="Oval_191"
                                data-name="Oval 191"
                                d="M241.823,1940.253a2.319,2.319,0,1,0-2.319-2.319A2.319,2.319,0,0,0,241.823,1940.253Z"
                                transform="translate(-233.432 -1917.397)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                              />
                              <path
                                id="Shape_1152"
                                data-name="Shape 1152"
                                d="M245.5,1934.913v-8.885a1.545,1.545,0,0,1,1.121-1.486l7.731-2.21a1.546,1.546,0,0,1,1.971,1.488v9.546"
                                transform="translate(-234.927 -1914.235)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                              />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                    <div className="tabHeading">
                      {/* &amp; Creator Kits. */}
                      <h3>Curated Playlists </h3>
                      <p>
                        Find inspiration using our professionally curated
                        playlists.
                      </p>
                    </div>
                  </div>
                  <div className="tabsContent">
                    <div className="tabsInnerContent">
                      <div className="searchvideoSection">
                        {/* &amp; creator kits guide */}
                        <p>Watch the curated playlists.</p>
                        <div className="videoContainer" onClick={togglePlay}>
                          <span></span>
                          <video poster="./creatorKits.png" controls>
                            <source src="./creatorKits.mp4" type="video/mp4" />
                          </video>
                        </div>
                      </div>
                      <div className="outOfScenario">
                        <h5>Curated Playlists</h5>
                        <p>
                          Use our curated playlists to find the perfect track
                          for your project. Playlists are created by genre/mood
                          or by the type of project you’re working on.
                        </p>
                        <div
                          className="catalogBtn-block text-center mt-5"
                          onClick={handleSearchPlaylists}
                        >
                          <button className="btn btnMainLarge btn-green">
                            Go to Playlists
                          </button>
                        </div>
                      </div>
                      {/* <div className="outOfScenario">
                    <h5>Creator Kits</h5>
                    <p>
                      Creator Kits include everything you need to add audio to
                      your project including: Music, Sound Effects, and Sound
                      Design. The projects includes stems so you can tailor the
                      kit to fit your needs.
                    </p>
                    <div
                      className="catalogBtn-block text-center mt-5"
                      onClick={handleCreatorKits}
                    >
                      <button className="btn btnMainLarge btn-green">
                        Go to Creator Kits
                      </button>
                    </div>
                  </div> */}
                    </div>
                  </div>
                </div>

                <div className="tabs">
                  <div className="tab" onClick={toggleClass}>
                    <div className="tabImg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="37.003"
                        height="37.003"
                        viewBox="0 0 37.003 37.003"
                      >
                        <g
                          id="Group_153"
                          data-name="Group 153"
                          transform="translate(1 1)"
                        >
                          <g id="video-file-upload">
                            <path
                              id="Shape_813"
                              data-name="Shape 813"
                              d="M228.748,1307.9H216.594a1.521,1.521,0,0,1-1.519-1.522v-31.959a1.521,1.521,0,0,1,1.519-1.522h20.2a1.514,1.514,0,0,1,1.074.446l5.632,5.642a1.519,1.519,0,0,1,.445,1.076v5.011"
                              transform="translate(-215.075 -1272.897)"
                              fill="none"
                              stroke="#c1d72e"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_814"
                              data-name="Shape 814"
                              d="M236.445,1292.391l-7.627-4.106a1.172,1.172,0,0,0-1.743,1.025v8.8a1.173,1.173,0,0,0,1.743,1.025l3.337-2.053"
                              transform="translate(-217.971 -1276.584)"
                              fill="none"
                              stroke="#c1d72e"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Oval_80"
                              data-name="Oval 80"
                              d="M246.281,1313.309a9.206,9.206,0,1,0-9.206-9.206A9.206,9.206,0,0,0,246.281,1313.309Z"
                              transform="translate(-220.484 -1278.307)"
                              fill="none"
                              stroke="#c1d72e"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_815"
                              data-name="Shape 815"
                              d="M249.075,1310.1V1300.9"
                              transform="translate(-223.203 -1279.703)"
                              fill="none"
                              stroke="#c1d72e"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_816"
                              data-name="Shape 816"
                              d="M248.027,1300.9l-3.452,3.452"
                              transform="translate(-222.147 -1279.61)"
                              fill="none"
                              stroke="#c1d72e"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              id="Shape_817"
                              data-name="Shape 817"
                              d="M249.075,1300.9l3.452,3.452"
                              transform="translate(-223.226 -1279.61)"
                              fill="none"
                              stroke="#c1d72e"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                          </g>
                        </g>
                      </svg>
                    </div>
                    <div className="tabHeading">
                      <h3>Upload a track for reference.</h3>
                      <p>Upload your own track to find similar songs.</p>
                    </div>
                  </div>
                  <div className="tabsContent">
                    <div className="tabsInnerContent">
                      <div className="searchvideoSection">
                        <p>Watch the upload a track search guide.</p>
                        <div className="videoContainer" onClick={togglePlay}>
                          <span></span>
                          <video poster="./uploadTrack.png" controls>
                            <source
                              src="./uploadTrackLaunchVersion.mp4"
                              type="video/mp4"
                            />
                          </video>
                        </div>
                        <div
                          className="catalogBtn-block"
                          onClick={handleSearchCatalog}
                        >
                          <button className="btn btnMainLarge btn-green">
                            Search catalog
                          </button>
                        </div>
                      </div>
                      <div className="outOfScenario">
                        <h5>Upload a reference track</h5>
                        <p>
                          If you have a track that sounds about right but
                          isn&#39;t available for your needs, we can find
                          similar songs for you to license based on your
                          reference track.
                        </p>
                        {/* <div
                      className="text-center"
                      style={{ marginTop: "20px" }}
                      onClick={handleSearchCatalog}
                    >
                      <button className="btn btnMainLarge">Try It Out!</button>
                    </div> */}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tabs">
                  <div
                    className="tab rounded-bottom-left"
                    onClick={toggleClass}
                  >
                    <div className="tabImg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="35.915"
                        height="39.987"
                        viewBox="0 0 35.915 39.987"
                      >
                        <g
                          id="Icon_-_Link"
                          data-name="Icon - Link"
                          transform="translate(0.993 0.993)"
                        >
                          <g id="Group_259" data-name="Group 259">
                            <g id="audio-file-upload">
                              <path
                                id="Shape_1576"
                                data-name="Shape 1576"
                                d="M245.567,2639.78H232.452a1.64,1.64,0,0,1-1.64-1.641v-34.464a1.64,1.64,0,0,1,1.64-1.641h21.792a1.638,1.638,0,0,1,1.159.481l6.077,6.084a1.645,1.645,0,0,1,.48,1.161v10.328"
                                transform="translate(-230.812 -2602.034)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.987"
                              />
                              <path
                                id="Shape_1577"
                                data-name="Shape 1577"
                                d="M247.073,2628.3c0,1.551-1.861,2.8-4.157,2.8s-4.157-1.254-4.157-2.8,1.861-2.8,4.157-2.8S247.073,2626.752,247.073,2628.3Z"
                                transform="translate(-232.222 -2606.158)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.987"
                              />
                              <path
                                id="Shape_1578"
                                data-name="Shape 1578"
                                d="M248.693,2626.333v-11.269a1.663,1.663,0,0,1,2.494-1.444l3.326,1.9"
                                transform="translate(-233.961 -2604.073)"
                                fill="none"
                                stroke="#c1d72e"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.987"
                              />
                              <g
                                id="Programming-Apps-Websites_Apps_app-window-link"
                                data-name="Programming-Apps-Websites / Apps / app-window-link"
                                transform="translate(17.846 21.943)"
                              >
                                <g id="Group_208" data-name="Group 208">
                                  <g id="app-window-link">
                                    <path
                                      id="Shape_1385"
                                      data-name="Shape 1385"
                                      d="M265.557,2638.054l3.527-3.527a3.326,3.326,0,1,0-4.7-4.705l-3.527,3.529"
                                      transform="translate(-254.001 -2628.849)"
                                      fill="none"
                                      stroke="#c1d72e"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="1.987"
                                    />
                                    <path
                                      id="Shape_1386"
                                      data-name="Shape 1386"
                                      d="M257.167,2637.034l-3.525,3.527a3.326,3.326,0,0,0,4.7,4.706l3.527-3.524"
                                      transform="translate(-252.667 -2630.184)"
                                      fill="none"
                                      stroke="#c1d72e"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="1.987"
                                    />
                                    <path
                                      id="Shape_1387"
                                      data-name="Shape 1387"
                                      d="M264.626,2634.928l-5.88,5.878"
                                      transform="translate(-253.658 -2629.84)"
                                      fill="none"
                                      stroke="#c1d72e"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="1.987"
                                    />
                                  </g>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                    <div className="tabHeading">
                      <h3>Use A Track URL From The Web.</h3>
                      <p>
                        Use a YouTube URL or Spotify Song link to find similar
                        tracks.
                      </p>
                    </div>
                  </div>
                  <div className="tabsContent">
                    <div className="tabsInnerContent">
                      <div className="searchvideoSection">
                        <p>Watch the link a track search guide.</p>
                        <div className="videoContainer" onClick={togglePlay}>
                          <span></span>
                          <video poster="./youtubeUrl.png" controls>
                            <source src="./simpleSearch.mp4" type="video/mp4" />
                          </video>
                        </div>
                        <div
                          className="catalogBtn-block"
                          onClick={handleSearchCatalog}
                        >
                          <button className="btn btnMainLarge btn-green">
                            Search catalog
                          </button>
                        </div>
                      </div>
                      <div className="outOfScenario">
                        <h5>Link a reference track</h5>
                        <p>
                          Found a track you love but don&apos;t have a license
                          to use it? Paste the YouTube URL or Spotify Song Link
                          into the Search Bar to find songs that are similar.
                        </p>
                        <a href="" className="tryOut">
                          Try it Out
                        </a>
                        <LinkSearch
                          placeholder={
                            isSyncHit
                              ? "Enter a keyword to seach..."
                              : "Enter a keyword, YouTube link, or Spotify song link…"
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Solutions />
          <Plans />
          <section
            className="slickSlider p-0"
            style={{
              background: "red",
            }}
          >
            <div className="featuredPlacementSection">
              {/* <div className="stars">
            <Image src={stars} alt="stars" />
          </div> */}

              <div className="slickContent">
                <h2>Featured Placements</h2>
                {/* <p>
              A strong storyline and script can move us, but the soundtrack
              transports us. If you love cinema as much as us, check out some of
              our featured placements. <br />
              Let the music inspire your next masterpiece!
            </p> */}
              </div>
              <Slider {...settings2}>
                {images.map((img: StaticImageData, idx) => (
                  <div
                    className={
                      idx === imageIndex ? "slide activeSlide" : "slide"
                    }
                    key={idx}
                  >
                    <div className="slickSlides">
                      <Image src={img} alt={img} />
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default Home;

import React from "react";
import { Row, Col, Dropdown, Tooltip } from "react-bootstrap";
import { RootState } from "../../store";
import Waveform from "../AudioPlayer/Waveform";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import PlayIcon from "../../images/playIcon.svg";
import PauseIcon from "../../images/pause.svg";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { changeTrack, playingStatus } from '../../store/playerSlice'
import { ITrack } from '../../store/tracksSlice'

interface ITrackProps {
  music: ITrack
}

const Track = ({ music }: ITrackProps) => {
  const dispatch = useDispatch()
  const { id, currentTime, duration, isPlaying } = useSelector(
    (state: RootState) => state.player,
  );
  const convertSecInToMin = (duration: number) => {
    if (duration != null) {
      let minutes = Math.floor(duration / 60).toString();
      minutes = minutes.length == 1 ? "0" + minutes : minutes;
      let seconds = (duration - parseInt(minutes) * 60).toString();
      seconds = seconds.length == 1 ? "0" + seconds : seconds;
      return minutes + ":" + seconds;
    }
  };
  return (
    <>
      <Row>
        <div className='trackRowWrapper'>
          <div className='trackRow'>
            <Col lg={2}>
              <div className='rowParticipant artistName'>
                {
                  ( (music.id === id) && isPlaying ) ?
                    <Image
                      src={PauseIcon}
                      alt='pauseIcon'
                      style={{ width: "40px" }}
                      onClick={() => dispatch(playingStatus(false))}
                    />
                    :
                    <Image
                      src={PlayIcon}
                      alt='playIcon'
                      style={{ width: "40px" }}
                      onClick={() => dispatch(changeTrack({ id: music.id, title: music.title, track: music.opusFile, peakData: music.peakDataFile, performedBy: music.performedBy }))}
                    />
                }

                <div className='playButtonIcon'>
                  <span className='PlayTitle'>{music.title}</span>
                  <a className='fire'></a>
                  <p>
                    <a className='playArtist'>{music.performedBy}</a>
                  </p>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <Waveform
                trackId={music.id}
                duration={music.duration}
                time={music.id == id ? currentTime : 0}
                track={music.opusFile}
                peakData={music.peakDataFile}
              />
            </Col>
            <Col lg={1}>
              <div className='rowParticipant duration'>
                <div style={{ display: "flex", alignItems: "center" }}>
                  {convertSecInToMin(music.duration)}
                </div>
              </div>
            </Col>

            <Col lg={3}>
              <div className='rowParticipant controls'>
                <OverlayTrigger overlay={<Tooltip>Information</Tooltip>}>
                  <a>
                    <IoIosInformationCircleOutline size={31} color='#87939c' />
                  </a>
                </OverlayTrigger>

                <OverlayTrigger overlay={<Tooltip>Similar Search</Tooltip>}>
                  <a>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='26.536'
                      height='26.536'
                      viewBox='0 0 26.536 26.536'>
                      <g id='icon-like-tracks' transform='translate(0.5 0.5)'>
                        <path
                          id='Path_1'
                          data-name='Path 1'
                          d='M310.243,311.623a10.621,10.621,0,1,0-10.621,10.62A10.623,10.623,0,0,0,310.243,311.623Z'
                          transform='translate(-289 -301)'
                          fill='#fff'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <line
                          id='Line_2'
                          data-name='Line 2'
                          x2='7.706'
                          y2='6.672'
                          transform='translate(17.624 18.659)'
                          fill='none'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <g
                          id='Icon_-_Mag-note'
                          data-name='Icon - Mag-note'
                          transform='translate(5.818 5.227)'>
                          <path
                            id='Shape_1577'
                            data-name='Shape 1577'
                            d='M244.306,2627.369c0,1.034-1.241,1.871-2.773,1.871s-2.773-.837-2.773-1.871,1.241-1.87,2.773-1.87S244.306,2626.334,244.306,2627.369Z'
                            transform='translate(-238.759 -2618.826)'
                            fill='none'
                            stroke='#6e7377'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='1'
                          />
                          <path
                            id='Shape_1578'
                            data-name='Shape 1578'
                            d='M248.693,2622.028v-7.518a1.109,1.109,0,0,1,1.664-.963l2.219,1.27'
                            transform='translate(-243.228 -2613.398)'
                            fill='none'
                            stroke='#6e7377'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='1'
                          />
                        </g>
                      </g>
                    </svg>
                  </a>
                </OverlayTrigger>

                <OverlayTrigger overlay={<Tooltip></Tooltip>}>
                  <a>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='22.93'
                      height='20.303'
                      viewBox='0 0 22.93 20.303'>
                      <g
                        id='icon-add-to-favorites'
                        transform='translate(0.619 0.513)'>
                        <path
                          id='Shape_185'
                          data-name='Shape 185'
                          d='M181.253,573.9l-7.07-7.281a5.369,5.369,0,0,1-1.031-6.258h0a5.532,5.532,0,0,1,8.8-1.409l1.516,1.382,1.516-1.382a5.532,5.532,0,0,1,8.8,1.409h0a5.36,5.36,0,0,1,.182,4.452'
                          transform='translate(-172.573 -557.365)'
                          fill='#fff'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Oval_11'
                          data-name='Oval 11'
                          d='M189.254,577.1a5.683,5.683,0,1,0-5.684-5.683A5.683,5.683,0,0,0,189.254,577.1Z'
                          transform='translate(-173.153 -557.807)'
                          fill='none'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_186'
                          data-name='Shape 186'
                          d='M189.571,568.73v5.684'
                          transform='translate(-173.469 -557.965)'
                          fill='none'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_187'
                          data-name='Shape 187'
                          d='M192.254,571.73h-5.683'
                          transform='translate(-173.311 -558.123)'
                          fill='none'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                      </g>
                    </svg>
                  </a>
                </OverlayTrigger>
                <OverlayTrigger overlay={<Tooltip>Download Track</Tooltip>}>
                  <a>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='22.743'
                      height='21.503'
                      viewBox='0 0 22.743 21.503'>
                      <g
                        id='icon-download'
                        transform='translate(0.5 21.003) rotate(-90)'>
                        <path
                          id='Shape_111'
                          data-name='Shape 111'
                          d='M11.589,4.254V.945A.92.92,0,0,0,10.7,0H.891A.92.92,0,0,0,0,.945V20.8a.92.92,0,0,0,.891.945H10.7a.92.92,0,0,0,.891-.945V17.489'
                          fill='#fff'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_112'
                          data-name='Shape 112'
                          d='M0,0H16.937'
                          transform='translate(3.566 10.872)'
                          fill='none'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                        <path
                          id='Shape_113'
                          data-name='Shape 113'
                          d='M4.457,0,0,4.727,4.457,9.454'
                          transform='translate(3.566 6.145)'
                          fill='none'
                          stroke='#6e7377'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='1'
                        />
                      </g>
                    </svg>
                  </a>
                </OverlayTrigger>
                <OverlayTrigger overlay={<Tooltip>Add to Playlist</Tooltip>}>
                  <a>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='22'
                      height='22'
                      viewBox='0 0 29.249 29.25'>
                      <g
                        id='icon-add-to-playlist'
                        transform='translate(0.5 0.5)'>
                        <g
                          id='Group_165'
                          data-name='Group 165'
                          transform='translate(0)'>
                          <g id='playlist-add'>
                            <path
                              id='Shape_1147'
                              data-name='Shape 1147'
                              d='M217.112,1936.624v-12.282a1.228,1.228,0,0,0-1.228-1.229H196.232a1.227,1.227,0,0,0-1.228,1.229v19.652a1.228,1.228,0,0,0,1.228,1.228h12.282'
                              transform='translate(-195.004 -1923.114)'
                              fill='transparent'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Oval_187'
                              data-name='Oval 187'
                              d='M206.846,1936.8a1.842,1.842,0,1,0-1.842-1.842A1.843,1.843,0,0,0,206.846,1936.8Z'
                              transform='translate(-192.722 -1920.831)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Oval_188'
                              data-name='Oval 188'
                              d='M199.846,1937.8a1.843,1.843,0,1,0-1.842-1.842A1.843,1.843,0,0,0,199.846,1937.8Z'
                              transform='translate(-194.319 -1920.603)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Shape_1148'
                              data-name='Shape 1148'
                              d='M201,1937.484v-7.057a1.229,1.229,0,0,1,.891-1.18l6.141-1.755a1.228,1.228,0,0,1,1.566,1.182v7.583'
                              transform='translate(-193.635 -1922.126)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Oval_189'
                              data-name='Oval 189'
                              d='M214.145,1948.4a6.141,6.141,0,1,0-6.141-6.141A6.142,6.142,0,0,0,214.145,1948.4Z'
                              transform='translate(-192.037 -1920.147)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Shape_1149'
                              data-name='Shape 1149'
                              d='M213,1939.114v4.913'
                              transform='translate(-190.896 -1919.462)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Shape_1150'
                              data-name='Shape 1150'
                              d='M211,1941.114h4.913'
                              transform='translate(-191.352 -1919.006)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </a>
                </OverlayTrigger>
                <OverlayTrigger overlay={<Tooltip>Create Playlist</Tooltip>}>
                  <a>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='22'
                      height='22'
                      viewBox='0 0 29.249 29.25'>
                      <g
                        id='icon-add-to-playlist'
                        transform='translate(0.5 0.5)'>
                        <g
                          id='Group_165'
                          data-name='Group 165'
                          transform='translate(0)'>
                          <g id='playlist-add'>
                            <path
                              id='Shape_1147'
                              data-name='Shape 1147'
                              d='M217.112,1936.624v-12.282a1.228,1.228,0,0,0-1.228-1.229H196.232a1.227,1.227,0,0,0-1.228,1.229v19.652a1.228,1.228,0,0,0,1.228,1.228h12.282'
                              transform='translate(-195.004 -1923.114)'
                              fill='transparent'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Oval_187'
                              data-name='Oval 187'
                              d='M206.846,1936.8a1.842,1.842,0,1,0-1.842-1.842A1.843,1.843,0,0,0,206.846,1936.8Z'
                              transform='translate(-192.722 -1920.831)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Oval_188'
                              data-name='Oval 188'
                              d='M199.846,1937.8a1.843,1.843,0,1,0-1.842-1.842A1.843,1.843,0,0,0,199.846,1937.8Z'
                              transform='translate(-194.319 -1920.603)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Shape_1148'
                              data-name='Shape 1148'
                              d='M201,1937.484v-7.057a1.229,1.229,0,0,1,.891-1.18l6.141-1.755a1.228,1.228,0,0,1,1.566,1.182v7.583'
                              transform='translate(-193.635 -1922.126)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Oval_189'
                              data-name='Oval 189'
                              d='M214.145,1948.4a6.141,6.141,0,1,0-6.141-6.141A6.142,6.142,0,0,0,214.145,1948.4Z'
                              transform='translate(-192.037 -1920.147)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Shape_1149'
                              data-name='Shape 1149'
                              d='M213,1939.114v4.913'
                              transform='translate(-190.896 -1919.462)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                            <path
                              id='Shape_1150'
                              data-name='Shape 1150'
                              d='M211,1941.114h4.913'
                              transform='translate(-191.352 -1919.006)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1.2'
                            />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </a>
                </OverlayTrigger>
                <OverlayTrigger overlay={<Tooltip>Add to Cart</Tooltip>}>
                  <a>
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
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='0.8'
                            />
                            <path
                              id='Shape_1172'
                              data-name='Shape 1172'
                              d='M248.5,1392.452h2a.732.732,0,0,1,.72.537l2.822,11.306H257'
                              transform='translate(-248.5 -1392.452)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='0.8'
                            />
                            <path
                              id='Shape_1173'
                              data-name='Shape 1173'
                              d='M265.656,1401.62l.8-2.251a.663.663,0,0,0-.1-.628.753.753,0,0,0-.6-.289H253.412'
                              transform='translate(-249.783 -1394.272)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='0.8'
                            />
                            <path
                              id='Shape_1174'
                              data-name='Shape 1174'
                              d='M255.293,1406.452h3.459'
                              transform='translate(-250.274 -1396.698)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='0.8'
                            />
                            <path
                              id='Oval_68'
                              data-name='Oval 68'
                              d='M265.2,1412.419a3.489,3.489,0,1,0-3.694-3.483A3.594,3.594,0,0,0,265.2,1412.419Z'
                              transform='translate(-251.895 -1396.395)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='0.8'
                            />
                            <path
                              id='Shape_1175'
                              data-name='Shape 1175'
                              d='M266.5,1408.452v2.787'
                              transform='translate(-253.201 -1397.305)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='0.8'
                            />
                            <path
                              id='Shape_1176'
                              data-name='Shape 1176'
                              d='M264.5,1410.452h2.955'
                              transform='translate(-252.679 -1397.912)'
                              fill='none'
                              stroke='#6e7377'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='0.8'
                            />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </a>
                </OverlayTrigger>
                <Dropdown alignCenter>
                  <OverlayTrigger overlay={<Tooltip>More</Tooltip>}>
                    <Dropdown.Toggle
                      variant=''
                      id='dropdown-autoclose-true dropdown-button-drop-up'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='22'
                        height='22'
                        viewBox='0 0 22 22'>
                        <g id='icon-elipsis' transform='translate(-422 -334)'>
                          <path
                            id='Oval_12'
                            data-name='Oval 12'
                            d='M429,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,429,347.25Z'
                            transform='translate(-1 -1)'
                            fill='none'
                            stroke='#6e7377'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='1'
                          />
                          <path
                            id='Oval_13'
                            data-name='Oval 13'
                            d='M434,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,434,347.25Z'
                            transform='translate(-1 -1)'
                            fill='none'
                            stroke='#6e7377'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='1'
                          />
                          <path
                            id='Oval_14'
                            data-name='Oval 14'
                            d='M439,347.25a1.25,1.25,0,1,0-1.25-1.25A1.25,1.25,0,0,0,439,347.25Z'
                            transform='translate(-1 -1)'
                            fill='none'
                            stroke='#6e7377'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='1'
                          />
                          <path
                            id='Oval_15'
                            data-name='Oval 15'
                            d='M433,355.5A10.5,10.5,0,1,0,422.5,345,10.5,10.5,0,0,0,433,355.5Z'
                            fill='none'
                            stroke='#6e7377'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='1'
                          />
                        </g>
                      </svg>
                    </Dropdown.Toggle>
                  </OverlayTrigger>
                  <Dropdown.Menu>
                    <Dropdown.Item>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16.927'
                        height='17.134'
                        viewBox='0 0 16.927 17.134'>
                        <g
                          id='Interface-Essential_Share_share-2'
                          data-name='Interface-Essential / Share / share-2'
                          transform='translate(-518 -3841.793)'>
                          <g
                            id='Group_395'
                            data-name='Group 395'
                            transform='translate(518.5 3842.5)'>
                            <g id='share-2'>
                              <path
                                id='Shape_1972'
                                data-name='Shape 1972'
                                d='M528.887,3851.192v9a.693.693,0,0,1-.693.693h-9a.693.693,0,0,1-.692-.693v-9a.693.693,0,0,1,.692-.692h2.77'
                                transform='translate(-518.5 -3844.96)'
                                fill='none'
                                stroke='#fff'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth='1'
                              />
                              <path
                                id='Shape_1973'
                                data-name='Shape 1973'
                                d='M537.5,3842.5l2.77,2.77-2.77,2.77'
                                transform='translate(-524.343 -3842.5)'
                                fill='none'
                                stroke='#fff'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth='1'
                              />
                              <path
                                id='Shape_1974'
                                data-name='Shape 1974'
                                d='M536.887,3846.5h-6.578a3.808,3.808,0,0,0-3.809,3.809v1.039'
                                transform='translate(-520.96 -3843.73)'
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
                      <span>Share</span>
                    </Dropdown.Item>

                    <Dropdown.Item>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='15.432'
                        height='16.579'
                        viewBox='0 0 15.432 16.579'>
                        <g
                          id='Music-Audio_Modern-Music_modern-music-dj'
                          data-name='Music-Audio / Modern-Music / modern-music-dj'
                          transform='translate(-343.015 -1624.558)'>
                          <g
                            id='Social-Medias-Rewards-Rating_Social-Profile_social-profile-avatar'
                            data-name='Social-Medias-Rewards-Rating / Social-Profile / social-profile-avatar'
                            transform='translate(170.108 1540.602)'>
                            <g id='Group' transform='translate(173.415 84.471)'>
                              <g id='social-profile-avatar'>
                                <path
                                  id='Shape'
                                  d='M182.888,100.035v-2.03h.677a2.03,2.03,0,0,0,2.03-2.03v-2.03h1.9a.338.338,0,0,0,.32-.441c-1.269-3.927-2.186-8.143-6.375-8.909a6.759,6.759,0,0,0-8,5.856,6.583,6.583,0,0,0,2.678,5.935v3.646'
                                  transform='translate(-173.415 -84.471)'
                                  fill='none'
                                  stroke='#fff'
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                  strokeWidth='1'
                                />
                              </g>
                            </g>
                            <path
                              id='Shape_186'
                              data-name='Shape 186'
                              d='M189.571,568.73V574.8'
                              transform='translate(-9.341 -479.918)'
                              fill='none'
                              stroke='#fff'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1'
                            />
                            <path
                              id='Shape_187'
                              data-name='Shape 187'
                              d='M192.636,571.73h-6.066'
                              transform='translate(-9.373 -479.885)'
                              fill='none'
                              stroke='#fff'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1'
                            />
                          </g>
                        </g>
                      </svg>
                      <span>Unfollow Artist</span>
                    </Dropdown.Item>

                    <Dropdown.Item>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='15.432'
                        height='16.579'
                        viewBox='0 0 15.432 16.579'>
                        <g
                          id='Music-Audio_Modern-Music_modern-music-dj'
                          data-name='Music-Audio / Modern-Music / modern-music-dj'
                          transform='translate(-343.015 -1624.558)'>
                          <g
                            id='Social-Medias-Rewards-Rating_Social-Profile_social-profile-avatar'
                            data-name='Social-Medias-Rewards-Rating / Social-Profile / social-profile-avatar'
                            transform='translate(170.108 1540.602)'>
                            <g id='Group' transform='translate(173.415 84.471)'>
                              <g id='social-profile-avatar'>
                                <path
                                  id='Shape'
                                  d='M182.888,100.035v-2.03h.677a2.03,2.03,0,0,0,2.03-2.03v-2.03h1.9a.338.338,0,0,0,.32-.441c-1.269-3.927-2.186-8.143-6.375-8.909a6.759,6.759,0,0,0-8,5.856,6.583,6.583,0,0,0,2.678,5.935v3.646'
                                  transform='translate(-173.415 -84.471)'
                                  fill='none'
                                  stroke='#fff'
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                  strokeWidth='1'
                                />
                              </g>
                            </g>
                            <path
                              id='Shape_186'
                              data-name='Shape 186'
                              d='M189.571,568.73V574.8'
                              transform='translate(-9.341 -479.918)'
                              fill='none'
                              stroke='#fff'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1'
                            />
                            <path
                              id='Shape_187'
                              data-name='Shape 187'
                              d='M192.636,571.73h-6.066'
                              transform='translate(-9.373 -479.885)'
                              fill='none'
                              stroke='#fff'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth='1'
                            />
                          </g>
                        </g>
                      </svg>
                      <span>Follow Artist</span>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </Col>
          </div>
        </div>
      </Row>
    </>
  );
};

export default Track;

import React from "react";
import Creatable from "react-select/dist/declarations/src/creatable";
import CreatableSelect from "react-select/creatable";
import Select from "react-select";
import { Form, Button } from "react-bootstrap";

const SearchTrack = () => {
  const options = [
    {
      value: "Come Out",
      label: "Come Out",
    },
    {
      value: "Come Out",
      label: "Come Out",
    },
    {
      value: "Hi",
      label: "Hi",
    },
    {
      value: "I Can See Them",
      label: "I Can See Them",
    },
    {
      value: "Run",
      label: "Run",
    },
    {
      value: "Ghostly Transition",
      label: "Ghostly Transition",
    },
    {
      value: "Impact-Bats And Church Bell",
      label: "Impact-Bats And Church Bell",
    },
    {
      value: " Owl impact",
      labe: "Owl impact",
    },
    {
      value: "Scary Nursery Rhymes 1",
      label: "Scary Nursery Rhymes 1",
    },
  ];

  return (
    <>
      <div className='fa'>
        <Form className='stickySearch largeStuff haveIcon'>
          <Select placeholder='Search Keywords' isClearable options={options} />

          <Button
            variant='default'
            type='submit'
            className='btnMainLarge stickyBtn searchBtn '>
            Search
          </Button>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className=''
            width='22.414'
            height='22.414'
            viewBox='0 0 22.414 22.414'>
            <g id='icon-magnifying-glass' transform='translate(1 1)'>
              <path
                id='Path_1'
                data-name='Path 1'
                d='M305.541,309.272a8.271,8.271,0,1,0-8.271,8.27A8.272,8.272,0,0,0,305.541,309.272Z'
                transform='translate(-289 -301)'
                fill='none'
                stroke='#c1d72e'
                strokeLinecap='round'
                strokeWidth='2'
              />
              <line
                id='Line_2'
                data-name='Line 2'
                x2='5.989'
                y2='5.866'
                transform='translate(14.011 14.134)'
                fill='none'
                stroke='#c1d72e'
                strokeLinecap='round'
                strokeWidth='2'
              />
            </g>
          </svg>
        </Form>
      </div>
    </>
  );
};

export default SearchTrack;

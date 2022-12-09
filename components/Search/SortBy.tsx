import React from 'react'
import Select from "react-select"

const SortBy = () => {
  return (
    <Select
      className='react-select-container'
      classNamePrefix='react-select'
      placeholder='Featured'
      // options={options}
      // onChange={(e) => handleFilterDropdown(e)}
      defaultValue='Featured'
      isSearchable={false}
      theme={(theme: { colors: any }) => ({
        ...theme,
        colors: {
          ...theme.colors,
          primary: "#c0d72d",
        },
        height: 43,
      })}
    />
  )
}

export default SortBy
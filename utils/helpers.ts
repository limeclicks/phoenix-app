import { State, Country, City } from 'country-state-city';
export const regex = {
  linkValidationRegex: /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/
}

export const getCountries = () => {
  return Country.getAllCountries().map((c) => ({
    label: c.name, value: c.name, code: c.isoCode
  }))
}

export const getStateByCountryCode = (code: string) => {
  return State.getStatesOfCountry(code).map((s) => ({
    label: s.name, value: s.name, code: s.isoCode
  }))
}

export const getCitiesByState = (countryCode: string, stateCode: string) => {
  return City.getCitiesOfState(countryCode, stateCode).map((c) => ({
    label: c.name,
    value: c.name
  }))
}
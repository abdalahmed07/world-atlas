import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom'

const ErrorPage = () => {
  const error = useRouteError()
  console.log(error)

  return (
    <>
      <h1>Error Occurred</h1>
      {error && <p>{error.statusText || error.message}</p>}

      <NavLink to="/">
        <button>Go Home</button>
      </NavLink>
    </>
  )
}

export default ErrorPage

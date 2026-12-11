import { Fragment } from 'react'

function RichText({ parts }) {
  return parts.map((part, index) => (
    <Fragment key={index}>
      {typeof part === 'string' ? part : <strong>{part.bold}</strong>}
    </Fragment>
  ))
}

export default RichText

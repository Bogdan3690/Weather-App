import { useState } from "react"

export const SearchForm = ({ onSubmit }) => {

    const [query, setQuery] = useState("")

    const handleChange = (e) => {
        setQuery(e.currentTarget.value)
    }

    
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(query)
    e.currentTarget.reset()
  }


    return(
        <form onSubmit={handleSubmit}>
          <input onChange={handleChange}  value={query} type="text" />
          <button type="submit" >Search</button>
          </form>
    )
}
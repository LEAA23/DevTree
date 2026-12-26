import { useState } from "react"
import { social } from "../../data/social"

const LinkTreeView = () => {
  const [devTreeLinks, setDevTreeLinks] = useState( social );
  console.log(devTreeLinks)
  return (
    <div>LinkTreeView</div>
  )
}

export default LinkTreeView
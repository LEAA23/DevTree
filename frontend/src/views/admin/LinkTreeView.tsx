import { useState } from "react"
import { social } from "../../data/social"
import DevTreeInput from "../../components/DevTreeInput";

const LinkTreeView = () => {
  const [devTreeLinks, setDevTreeLinks] = useState( social );

  const handleURLChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const updatedLinks = devTreeLinks.map(devTreeLink => {
      if( devTreeLink.name === e.target.name ) {
        return {
          ...devTreeLink,
          url: e.target.value
        }
      }

      return devTreeLink;
    })

    setDevTreeLinks(updatedLinks);
  }

  const handleEnableLink = (socialNetwork: string) => {
    const updatedLinks = devTreeLinks.map(devTreeLink => {
      if( devTreeLink.name === socialNetwork ) {
        return {
          ...devTreeLink,
          enabled: !devTreeLink.enabled
        }
      }
      return devTreeLink;
    });

    setDevTreeLinks(updatedLinks);
  }

  return (
    <>
      <div className="space-y-5">
        {devTreeLinks.map( item => (
          <DevTreeInput
            key={item.name}
            item={item}
            handleURLChange={handleURLChange}
            handleEnableLink={handleEnableLink}
          />
        ) )}
      </div>
    </>
  )
}

export default LinkTreeView
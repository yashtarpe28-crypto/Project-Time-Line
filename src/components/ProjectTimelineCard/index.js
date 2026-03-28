// Write your code here{
import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimeLineCard = props => {
  const {projectTimeDetails} = props
  const {projectTitle, description, imageUrl, projectUrl, duration} =
    projectTimeDetails
  return (
    <>
      <img src={imageUrl} className="image-project" alt="project" />
      <div className="duration-container">
        <h1 className="project-text-heading">{projectTitle}</h1>
        <div className="duration-container-project">
          <AiFillCalendar className="icon-calender" />
          <p className="duration">{duration}</p>
        </div>
      </div>
      <p>{description}</p>
      <a href={projectUrl} className="visit">
        Visit
      </a>
    </>
  )
}
export default ProjectTimeLineCard

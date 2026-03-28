// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {courseTimeDetails} = props
  const {title, courseTitle, description, duration, tagsList} =
    courseTimeDetails
  return (
    <div className="course-container">
      <div className="title-duration-container">
        <h1 className="course-heading">{courseTitle}</h1>
        <div className="duration-container">
          <AiFillClockCircle className="icon-clock" />
          <p className="duration-time-course">{duration}</p>
        </div>
      </div>
      <p className="description-text">{description}</p>
      <div className="couse-title-container">
        <ul className="container-list-name">
          {tagsList.map(eachName => (
            <li key={eachName.id} className="list-name-container">
              <p className="name-list"> {eachName.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
export default CourseTimelineCard

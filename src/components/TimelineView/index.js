import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimeLineCard from '../ProjectTimelineCard'
import './index.css'

const TimeLineView = props => {
  const {timelineItemsList} = props

  const renderTimeLineView = () => (
    <div className="chorno-container">
      <Chrono
        mode="VERTICAL_ALTERNATING"
        theme={{
          secondary: 'white',
        }}
        items={timelineItemsList}
        className="chorno-container"
      >
        {timelineItemsList.map(eachItem => {
          if (eachItem.categoryId === 'COURSE') {
            return (
              <CourseTimelineCard
                key={eachItem.id}
                courseTimeDetails={eachItem}
              />
            )
          } else {
            return (
              <ProjectTimeLineCard
                key={eachItem.id}
                projectTimeDetails={eachItem}
              />
            )
          }
        })}
      </Chrono>
    </div>
  )

  return (
    <div className="time-line-container">
      <h1 className="heading-journey">
        MY JOURNEY OF <br /> CCBP 4.0
      </h1>
      {renderTimeLineView()}
    </div>
  )
}

export default TimeLineView

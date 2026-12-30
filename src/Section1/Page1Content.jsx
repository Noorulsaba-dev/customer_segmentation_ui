import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='pb-10 pt-6 px-4 sm:px-8 lg:px-18 min-h-[90vh] flex flex-col lg:flex-row justify-between items-stretch gap-8'>
      <LeftContent />
      <RightContent users={props.users}  />
    </div>
  )
}

export default Page1Content

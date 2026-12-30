import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='w-full lg:w-2/3 p-2 sm:p-4 flex flex-nowrap rounded-4xl gap-4 sm:gap-6 overflow-x-auto'>
      {props.users.map(function (elem, index) {
        return <RightCard key={index} id={index} color={elem.color} img={elem.img} intro={elem.intro} tag={elem.tag} />
      })}
    </div>
  )
}

export default RightContent
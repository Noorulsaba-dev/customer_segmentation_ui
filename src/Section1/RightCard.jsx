import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-87.5 sm:h-105 lg:h-full shrink-0 w-full sm:w-80 overflow-hidden relative rounded-3xl'>
        <img className='h-full w-full object-cover' src={props.img} alt={props.tag} />
        <RightCardContent id={props.id} color={props.color} intro={props.intro} tag={props.tag} />
    </div>
  )
}

export default RightCard

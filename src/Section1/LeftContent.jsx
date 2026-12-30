import Arrow from './Arrow'
import HeroText from './HeroText'

const LeftContent = () => {
  return (
    <div className='w-full lg:w-1/3 flex flex-col justify-between gap-8'>
      <HeroText />
      <Arrow />
    </div>
  )
}

export default LeftContent

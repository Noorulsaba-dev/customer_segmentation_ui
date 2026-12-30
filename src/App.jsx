import Section1 from "./Section1/Section1"

function App() {
  const users = [
    {
      img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Prime customers, that have access to bank credit and are satisfied with the current product.',
      tag: 'Satisfied',
      color: 'royalblue'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661292198453-97a62adadc4b?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Prime customers, that have access to bank credit and are not satisfied with the current service.',
      tag: 'Underserved',
      color: 'lightseagreen'
    },
    {
      img: 'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Customers from near prime and sub-prime segments with no access to bank credit.',
      tag: 'Underbanked',
      color: 'black'
    },
    {
      img: 'https://images.unsplash.com/photo-1581091212911-f4efc3f71c48?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Empowering financially underserved individuals with access to reliable and inclusive credit solutions.',
      tag: 'FinancialInclusive',
      color: 'green'
    }
  ]

  return (
    <>
      <div>
        <Section1 users={users} />
      </div>
    </>
  )
}

export default App

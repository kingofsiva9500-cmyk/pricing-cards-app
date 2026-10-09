import Button from './Button'

const Card = ({ plan }) => {
  console.log(plan);
  
  return (
    <div className={'small-container'}>
      <h2 className='title'>{plan.title}</h2>
      <p className="price">{plan.price}</p>
      <ul className="features">
        {plan.features.map((feature) => (
          <li
           
            className={`feature ${feature.available ? 'available' : 'unavailable'}`}
          >
            <i
              className={`feature-status fa-solid ${
                feature.available ? 'fa-check' : 'fa-xmark'
              }`}
            />
            {feature.text}
          </li>
        ))}
      </ul>
      <Button label ='BUTTON' />
    </div>
  )
}

export default Card
import Card from './components/PricingCard'
import './App.css'
import pricingPlans from './data/Pricingdata'

const App = () => (
    <div className="container">
      {pricingPlans.map((plan) => (
        <Card key={plan.id} plan={plan} />
       
      ))}
    </div>
)

export default App
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PlanCard = ({ plan, onSubscribe }) => {
  const { isAuthenticated } = useAuth();

  const handleSubscribe = () => {
    if (onSubscribe) {
      onSubscribe(plan.id);
    }
  };

  return (
    <div className="card hover:shadow-xl transition-shadow duration-300 border-2 border-gray-100">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
        <div className="mb-4">
          <span className="text-4xl font-bold text-primary-600">₹{plan.price}</span>
          <span className="text-gray-600">/month</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center text-gray-700">
          <span className="text-primary-600 mr-2">📊</span>
          <span className="font-semibold">{plan.data}</span> Data
        </div>
        <div className="flex items-center text-gray-700">
          <span className="text-primary-600 mr-2">📞</span>
          <span>{plan.calls}</span> Calls
        </div>
        <div className="flex items-center text-gray-700">
          <span className="text-primary-600 mr-2">💬</span>
          <span>{plan.sms}</span> SMS
        </div>
        <div className="flex items-center text-gray-700">
          <span className="text-primary-600 mr-2">📅</span>
          <span>{plan.validity}</span> Validity
        </div>
      </div>

      {plan.features && plan.features.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold text-gray-800 mb-2">Features:</h4>
          <ul className="space-y-1">
            {plan.features.map((feature, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-center">
                <span className="text-primary-500 mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {isAuthenticated ? (
        <button
          onClick={handleSubscribe}
          className="w-full btn-primary"
        >
          Subscribe Now
        </button>
      ) : (
        <Link to="/login" className="block w-full btn-primary text-center">
          Login to Subscribe
        </Link>
      )}
    </div>
  );
};

export default PlanCard;


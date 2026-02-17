import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getCurrentUser } from '../lib/auth';
import DashboardLayout from '../components/DashboardLayout';

export default function Billing() {
  const [user, setUser] = useState(null);
  const [trialExpired, setTrialExpired] = useState(false);
  const [showAdminBypass, setShowAdminBypass] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [verificationStatus, setVerificationStatus] = useState('');
  const router = useRouter();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);
    
    // Simulate checking trial status
    // In a real app, this would come from your backend
    setTrialExpired(true);
  }, []);

  const handleAdminBypass = () => {
    if (adminCode === 'ADMIN-BYPASS-3333') {
      setVerificationStatus('success');
      // In a real app, this would grant premium access to the user
      setTimeout(() => {
        alert('Premium access granted through admin bypass!');
        router.push('/dashboard');
      }, 500);
    } else {
      setVerificationStatus('error');
      setTimeout(() => setVerificationStatus(''), 3000);
    }
  };

  if (!user) {
    return null; // Render nothing until we verify the user is authenticated
  }

  return (
    <DashboardLayout>
      <div className="mt-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Subscription Status</h3>
            
            {trialExpired ? (
              <div className="mt-4">
                <p className="text-gray-600">Your 24-hour free trial has expired.</p>
                <p className="text-gray-600 mt-2">To continue using WebBuilder.org, please upgrade to a premium plan or enter an admin access code.</p>
              </div>
            ) : (
              <div className="mt-4">
                <p className="text-gray-600">Your free trial expires in <span className="font-semibold">2 hours</span>.</p>
                <p className="text-gray-600 mt-2">Upgrade to a premium plan to continue using WebBuilder.org after your trial ends.</p>
              </div>
            )}

            <div className="mt-8">
              <h4 className="text-md font-medium text-gray-900">Premium Plan</h4>
              <div className="mt-4 bg-blue-50 rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold">$10<span className="text-lg font-normal text-gray-600">/month</span></p>
                    <p className="text-gray-600 mt-1">Full access to all features</p>
                  </div>
                  <button className="ml-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Upgrade Now
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <h4 className="text-md font-medium text-gray-900">Admin Access</h4>
                <button 
                  onClick={() => setShowAdminBypass(!showAdminBypass)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {showAdminBypass ? 'Cancel' : 'Enter Code'}
                </button>
              </div>
              
              {showAdminBypass && (
                <div className="mt-4">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={adminCode}
                      onChange={(e) => setAdminCode(e.target.value)}
                      placeholder="Enter admin code"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button
                      onClick={handleAdminBypass}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      Submit
                    </button>
                  </div>
                  
                  {verificationStatus === 'success' && (
                    <div className="mt-3 p-3 bg-green-100 text-green-700 rounded-md text-sm">
                      Success! Premium access granted.
                    </div>
                  )}
                  
                  {verificationStatus === 'error' && (
                    <div className="mt-3 p-3 bg-red-100 text-red-700 rounded-md text-sm">
                      Invalid admin code. Please try again.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-8">
              <h4 className="text-md font-medium text-gray-900">Features Included</h4>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="ml-2 text-gray-600">Unlimited websites</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="ml-2 text-gray-600">Custom domains</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="ml-2 text-gray-600">AI website generation</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="ml-2 text-gray-600">Priority support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
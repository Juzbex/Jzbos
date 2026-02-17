import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getCurrentUser } from '../lib/auth';
import DashboardLayout from '../components/DashboardLayout';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [trialDaysLeft, setTrialDaysLeft] = useState(1);
  const [trialHoursLeft, setTrialHoursLeft] = useState(0);
  const [websites, setWebsites] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);

    // Simulate trial period calculation (24 hours total)
    // In a real app, this would come from your database
    setTrialDaysLeft(0);
    setTrialHoursLeft(2);
  }, []);

  const handleCreateNewWebsite = () => {
    router.push('/editor');
  };

  if (!user) {
    return null; // Render nothing until we verify the user is authenticated
  }

  return (
    <DashboardLayout>
      <div className="mt-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Welcome back, {user.email}!</h3>
            <div className="mt-2 max-w-xl text-sm text-gray-500">
              <p>You have <span className="font-semibold">{trialDaysLeft} days and {trialHoursLeft} hours</span> left in your free trial.</p>
            </div>
            <div className="mt-5">
              <button
                onClick={handleCreateNewWebsite}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Create New Website
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-medium text-gray-900">Your Websites</h2>
          
          {websites.length === 0 ? (
            <div className="mt-4 bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <p className="text-gray-500">You haven't created any websites yet. Start by creating your first website!</p>
              </div>
            </div>
          ) : (
            <ul className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {websites.map((website) => (
                <li key={website.id} className="col-span-1 bg-white rounded-lg shadow divide-y divide-gray-200">
                  <div className="w-full flex items-center justify-between p-6 space-x-6">
                    <div className="flex-1 truncate">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-gray-900 text-sm font-medium truncate">{website.name}</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          website.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {website.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <p className="mt-1 text-gray-500 text-sm truncate">{website.url}</p>
                    </div>
                  </div>
                  <div>
                    <div className="-mt-px flex divide-x divide-gray-200">
                      <div className="w-0 flex-1 flex">
                        <a
                          href={`/editor?id=${website.id}`}
                          className="relative -mr-px w-0 flex-1 inline-flex items-center justify-center py-4 text-sm text-gray-700 font-medium border border-transparent rounded-bl-lg hover:text-gray-500"
                        >
                          Edit
                        </a>
                      </div>
                      <div className="w-0 flex-1 flex">
                        <a
                          href={`https://${website.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative w-0 flex-1 inline-flex items-center justify-center py-4 text-sm text-gray-700 font-medium border border-transparent rounded-br-lg hover:text-gray-500"
                        >
                          View
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}